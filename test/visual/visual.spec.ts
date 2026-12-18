import { test, expect } from '@playwright/test';
import percySnapshot from '@percy/playwright';
import { gotoAndSettle, registerVisualTests } from '../../playwright-helpers/visual-helper';
import { getVisualPages, type App } from '../../playwright-helpers/visual-pages';

const appName = process.env.APP_NAME as App;

registerVisualTests(appName, getVisualPages(appName));

const popoverUrl = appName === 'vanilla-app' ? '/components/popover.html' : '/components/popover';
const placements = ['bottom-start', 'bottom-end', 'top-start', 'top-end'] as const;

const placementDescriptions: Record<typeof placements[number], string> = {
  'bottom-start': 'below the trigger aligned to its start edge',
  'bottom-end': 'below the trigger aligned to its end edge',
  'top-start': 'above the trigger aligned to its start edge',
  'top-end': 'above the trigger aligned to its end edge',
};

test.describe(`Cuisine popover placement - ${appName}`, () => {
  for (const direction of ['ltr', 'rtl'] as const) {
    for (const position of placements) {
      test(`places the cuisine popover ${placementDescriptions[position]} in ${direction}`, async ({ page }) => {
        await gotoAndSettle(page, `${popoverUrl}?PERCY=true`);

        const popover = page.getByTestId('popover-cuisine');
        await popover.evaluate(async (element, props) => {
          const panel = element as HTMLElement & { position: string; updateComplete: Promise<unknown> };
          panel.position = props.position;
          panel.parentElement?.setAttribute('dir', props.direction);
          await panel.updateComplete;
        }, { position, direction });

        const trigger = page.getByTestId('popover-cuisine-trigger');
        const surface = popover.getByTestId('pie-popover');
        await expect.poll(async () => {
          const [triggerBox, surfaceBox] = await Promise.all([trigger.boundingBox(), surface.boundingBox()]);
          if (!triggerBox || !surfaceBox) return false;
          const alignRight = position.endsWith('end') !== (direction === 'rtl');
          const horizontalGap = alignRight
            ? triggerBox.x + triggerBox.width - surfaceBox.x - surfaceBox.width
            : triggerBox.x - surfaceBox.x;
          const verticalGap = position.startsWith('top')
            ? triggerBox.y - surfaceBox.y - surfaceBox.height - 8
            : surfaceBox.y - triggerBox.y - triggerBox.height - 8;
          return Math.abs(horizontalGap) < 1 && Math.abs(verticalGap) < 1;
        }).toBe(true);

        await percySnapshot(page, `Cuisine popover ${position} - ${placementDescriptions[position]} - ${direction}`);
      });
    }
  }
});
