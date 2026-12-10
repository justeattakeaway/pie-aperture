import { test, expect } from '@playwright/test';
import { PopoverPage } from '../playwright/page-objects/popover.page';

// pie-popover is a controlled component: it only requests open and close through its two events,
// and the consumer owns isOpen. These tests exercise that contract through the PIE triggers in the
// shared Aperture page, across every app.
test.describe(`Popover Page - ${process.env.APP_NAME}`, () => {

    test('renders closed by default with the content hidden', async ({ page }) => {
        // Arrange
        const popoverPage = new PopoverPage(page);

        // Act
        await popoverPage.goto();

        // Assert
        await expect(popoverPage.popover).toHaveJSProperty('isOpen', false);
        await expect(popoverPage.status).toHaveText('Popover is closed');
        await expect(popoverPage.option).toBeHidden();
    });

    test('clicking the PIE button trigger opens the popover and updates the controlled state', async ({ page }) => {
        // Arrange
        const popoverPage = new PopoverPage(page);
        await popoverPage.goto();

        // Act
        await popoverPage.trigger.click();

        // Assert
        await expect(popoverPage.status).toHaveText('Popover is open');
        await expect(popoverPage.popover).toHaveJSProperty('isOpen', true);
        await expect(popoverPage.option).toBeVisible();
    });

    test('clicking the trigger again closes the popover', async ({ page }) => {
        // Arrange
        const popoverPage = new PopoverPage(page);
        await popoverPage.goto();

        // Act
        await popoverPage.trigger.click();
        await expect(popoverPage.status).toHaveText('Popover is open');

        await popoverPage.trigger.click();

        // Assert
        await expect(popoverPage.status).toHaveText('Popover is closed');
    });

    test('keeps aria-expanded in sync with the controlled state', async ({ page }) => {
        // Arrange
        const popoverPage = new PopoverPage(page);
        await popoverPage.goto();

        const triggerButton = popoverPage.internalButton('popover-trigger');

        // Assert
        await expect(triggerButton).toHaveAttribute('aria-expanded', 'false');

        // Act
        await popoverPage.trigger.click();

        // Assert
        await expect(triggerButton).toHaveAttribute('aria-expanded', 'true');
    });

    test('associates the trigger with the popover', async ({ page }) => {
        // Arrange
        const popoverPage = new PopoverPage(page);
        await popoverPage.goto();

        // The element relationship is the only way the trigger's internal button can reference a
        // popover outside its shadow root. Where the browser lacks the ARIA element-reflection API
        // the relationship cannot be represented, so there is nothing meaningful to assert.
        test.skip(!(await popoverPage.supportsAriaControlsElements()), 'ariaControlsElements is not supported in this browser');

        // Assert
        await expect.poll(() => popoverPage.controlsPopover('popover-trigger', 'popover-filter')).toBe(true);
    });

    test('pressing Escape from the content closes the popover and returns focus to the trigger', async ({ page }) => {
        // Arrange
        const popoverPage = new PopoverPage(page);
        await popoverPage.goto();
        await popoverPage.trigger.click();
        await expect(popoverPage.status).toHaveText('Popover is open');

        // Move focus off the trigger and into the popover content, so focus restoration is exercised.
        await popoverPage.optionInner.focus();
        await expect(popoverPage.optionInner).toBeFocused();

        // Act
        await page.keyboard.press('Escape');

        // Assert: focus lands on the trigger's internal element, not just the host.
        await expect(popoverPage.status).toHaveText('Popover is closed');
        await expect(popoverPage.internalButton('popover-trigger')).toBeFocused();
    });

    test('clicking outside the popover closes it', async ({ page }) => {
        // Arrange
        const popoverPage = new PopoverPage(page);
        await popoverPage.goto();
        await popoverPage.trigger.click();
        await expect(popoverPage.status).toHaveText('Popover is open');

        // Act: activate something outside the trigger and popover.
        await page.getByRole('heading', { name: 'PIE button trigger', exact: true }).click();

        // Assert
        await expect(popoverPage.status).toHaveText('Popover is closed');
    });

    test('using a control inside the popover does not close it', async ({ page }) => {
        // Arrange
        const popoverPage = new PopoverPage(page);
        await popoverPage.goto();
        await popoverPage.trigger.click();
        await expect(popoverPage.status).toHaveText('Popover is open');

        // Act: activate a control inside the popover.
        await popoverPage.option.click();

        // Assert: the popover stays open so composed controls remain usable.
        await expect(popoverPage.status).toHaveText('Popover is open');
        await expect(popoverPage.option).toBeVisible();
    });

    test('opens and closes with the keyboard from the trigger', async ({ page }) => {
        // Arrange
        const popoverPage = new PopoverPage(page);
        await popoverPage.goto();

        // Focus the trigger's interactive element, as a keyboard user reaches it with Tab.
        await popoverPage.internalButton('popover-trigger').focus();

        // Act
        await page.keyboard.press('Enter');

        // Assert
        await expect(popoverPage.status).toHaveText('Popover is open');

        // Act
        await page.keyboard.press('Escape');

        // Assert
        await expect(popoverPage.status).toHaveText('Popover is closed');
    });

    test('the PIE icon button trigger drives the same controlled behaviour', async ({ page }) => {
        // Arrange
        const popoverPage = new PopoverPage(page);
        await popoverPage.goto();

        // Act
        await popoverPage.iconTrigger.click();

        // Assert
        await expect(popoverPage.iconStatus).toHaveText('Popover is open');
        await expect(popoverPage.iconPopover).toHaveJSProperty('isOpen', true);

        // Act
        await popoverPage.iconTrigger.click();

        // Assert
        await expect(popoverPage.iconStatus).toHaveText('Popover is closed');
    });

    test('pressing Escape from the content returns focus to the icon button trigger', async ({ page }) => {
        // Arrange
        const popoverPage = new PopoverPage(page);
        await popoverPage.goto();
        await popoverPage.iconTrigger.click();
        await expect(popoverPage.iconStatus).toHaveText('Popover is open');

        await popoverPage.iconOption.focus();
        await expect(popoverPage.iconOption).toBeFocused();

        // Act
        await page.keyboard.press('Escape');

        // Assert
        await expect(popoverPage.iconStatus).toHaveText('Popover is closed');
        await expect(popoverPage.internalButton('popover-icon-trigger')).toBeFocused();
    });

    test('closed content is hidden and skipped by keyboard navigation', async ({ page }) => {
        // Arrange
        const popoverPage = new PopoverPage(page);
        await popoverPage.goto();

        const option = popoverPage.option;
        await expect(option).toBeHidden();

        // Act: tab from the trigger while the popover is closed.
        await popoverPage.internalButton('popover-trigger').focus();
        await page.keyboard.press('Tab');

        // Assert: focus never lands on the hidden content.
        await expect(option).not.toBeFocused();
    });

    test('manual focus management leaves focus handling to the consumer', async ({ page }) => {
        // Arrange
        const popoverPage = new PopoverPage(page);
        await popoverPage.goto();
        await popoverPage.manualTrigger.click();
        await expect(popoverPage.manualPopover).toHaveJSProperty('isOpen', true);

        // Act: move focus into the popover, then close it with Escape.
        await page.keyboard.press('Tab');
        await page.keyboard.press('Escape');

        // Assert: the popover closes but does not reclaim focus for the consumer.
        await expect(popoverPage.manualPopover).toHaveJSProperty('isOpen', false);
        await expect(popoverPage.manualTrigger).not.toBeFocused();
    });

    test('hydrates without console errors and remains interactive', async ({ page }) => {
        // Arrange: capture anything that indicates a hydration mismatch.
        const hydrationErrors: string[] = [];
        const record = (text: string) => {
            if (/hydrat|mismatch/i.test(text)) hydrationErrors.push(text);
        };

        page.on('pageerror', (error) => record(error.message));
        page.on('console', (message) => {
            if (message.type() === 'error') record(message.text());
        });

        const popoverPage = new PopoverPage(page);

        // Act
        await popoverPage.goto();

        // Assert: closed on load, then interactive after hydration.
        await expect(popoverPage.status).toHaveText('Popover is closed');
        await popoverPage.trigger.click();
        await expect(popoverPage.status).toHaveText('Popover is open');

        expect(hydrationErrors).toEqual([]);
    });
});
