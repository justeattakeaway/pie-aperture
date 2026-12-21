import { type Locator, type Page } from '@playwright/test';
const { APP_NAME } = process.env;

export class PopoverPage {
    readonly page: Page;
    readonly trigger: Locator;
    readonly popover: Locator;
    readonly status: Locator;
    readonly iconTrigger: Locator;
    readonly iconPopover: Locator;
    readonly iconStatus: Locator;
    readonly manualTrigger: Locator;
    readonly manualPopover: Locator;
    readonly option: Locator;
    readonly optionInner: Locator;
    readonly iconOption: Locator;
    readonly filterSummary: Locator;
    readonly under30Filter: Locator;
    readonly cuisineTrigger: Locator;
    readonly cuisinePopover: Locator;
    readonly cuisineOptions: Locator;
    readonly rtlTrigger: Locator;
    readonly rtlPopover: Locator;
    readonly customPopover: Locator;

    constructor(page: Page) {
        this.page = page;
        this.trigger = page.getByTestId('popover-trigger');
        this.popover = page.getByTestId('popover');
        this.status = page.getByTestId('popover-status');
        this.iconTrigger = page.getByTestId('popover-icon-trigger');
        this.iconPopover = page.getByTestId('popover-icon');
        this.iconStatus = page.getByTestId('popover-icon-status');
        this.manualTrigger = page.getByTestId('popover-manual-trigger');
        this.manualPopover = page.getByTestId('popover-manual');
        this.option = page.getByTestId('popover-option-vegetarian');
        this.optionInner = page.locator('[data-test-id="popover-option-vegetarian"] input');
        this.iconOption = page.getByTestId('popover-icon').getByRole('button', { name: 'Save restaurant', exact: true });
        this.filterSummary = page.getByTestId('popover-filter-summary');
        this.under30Filter = page.getByTestId('popover-option-under-30');
        this.cuisineTrigger = page.getByTestId('popover-cuisine-trigger');
        this.cuisinePopover = page.getByTestId('popover-cuisine');
        this.cuisineOptions = page.getByTestId('popover-cuisine-options');
        this.rtlTrigger = page.getByTestId('popover-rtl-trigger');
        this.rtlPopover = page.getByTestId('popover-rtl');
        this.customPopover = page.getByTestId('popover-custom');
    }

    async goto() {
        const url = 'components/popover';
        await this.page.goto(APP_NAME === 'vanilla-app' ? `${url}.html` : url);

        // Wait until the popover has upgraded and wired its trigger. SSR renders the trigger's
        // shadow DOM, so the shadow button alone is not enough: the popover sets aria-expanded on the
        // trigger's internal element once it has found the trigger and attached its click listener.
        await this.page.waitForFunction(() => {
            const trigger = document.querySelector('#popover-trigger');
            const innerButton = trigger && trigger.shadowRoot && trigger.shadowRoot.querySelector('button');
            return Boolean(innerButton && innerButton.hasAttribute('aria-expanded'));
        });
    }

    // The internal interactive element inside a PIE trigger's shadow root. Playwright's CSS engine
    // pierces open shadow roots, so this resolves the button the trigger exposes to assistive tech.
    internalButton(triggerId: string): Locator {
        return this.page.locator(`#${triggerId} button`);
    }

    // Whether the browser can represent an element relationship across a shadow boundary. Where this
    // is unavailable, the trigger's internal button cannot reference a popover outside its shadow
    // root, so the relationship cannot be asserted (a limitation the component documents).
    supportsAriaControlsElements(): Promise<boolean> {
        return this.page.evaluate(() => 'ariaControlsElements' in Element.prototype);
    }

    // Whether the trigger's internal interactive element controls the popover. This checks the DOM
    // relationship only: the PIE trigger's `aria.controlsElement` just proves the reference was passed
    // in, not that the browser exposes a working relationship.
    async controlsPopover(triggerId: string, popoverId: string): Promise<boolean> {
        return this.page.evaluate(({ triggerId: id, popoverId: controlledId }) => {
            const host = document.querySelector(`#${id}`);
            const button = host?.shadowRoot?.querySelector('button, a') as (HTMLElement & {
                ariaControlsElements?: Array<Element | null>;
            }) | null;

            return button?.ariaControlsElements?.some((controlled) => controlled?.id === controlledId) ?? false;
        }, { triggerId, popoverId });
    }
}
