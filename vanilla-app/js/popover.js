import '@justeattakeaway/pie-webc/components/button.js';
import '@justeattakeaway/pie-webc/components/divider.js';
import '@justeattakeaway/pie-webc/components/icon-button.js';
import '@justeattakeaway/pie-webc/components/popover.js';
import '@justeattakeaway/pie-icons-webc/dist/IconFilters.js';
import './shared.js';
import './utils/navigation.js';
import '../css/popover.css';

document.querySelector('#app').innerHTML = `
    <p>
        <strong>Note:</strong> pie-popover is a controlled component - the consumer owns
        <code> isOpen</code> and responds to the <code>pie-popover-open</code> and
        <code> pie-popover-close</code> events. The popover only requests a state change; it never
        changes <code>isOpen</code> itself. It opens below the trigger (bottom-start) and is
        anchored to a relatively positioned wrapper.
    </p>

    <h2>PIE button trigger</h2>
    <p>
        The trigger is a <code>pie-button</code>. Activating it requests open when closed and close
        when open. Clicking outside or pressing <kbd>Escape</kbd> requests close. The popover keeps
        <code> aria-controls</code> and <code>aria-expanded</code> on the trigger in sync, so the
        consumer does not set them.
    </p>
    <p><strong>How to test:</strong></p>
    <ol>
        <li>Press <kbd>Tab</kbd> to the trigger, then <kbd>Enter</kbd> or <kbd>Space</kbd> to open.</li>
        <li>Tab into the content and activate a filter - the popover stays open.</li>
        <li>Press <kbd>Escape</kbd> or click outside - the popover closes and focus returns to the trigger.</li>
    </ol>
    <div class="c-popover-anchor">
        <pie-button id="popover-trigger" data-test-id="popover-trigger">Filters</pie-button>
        <pie-popover id="popover-filter" data-test-id="popover" trigger="popover-trigger">
            <div class="c-popover-content">
                <p class="c-popover-content__text">Refine your results</p>
                <pie-button size="xsmall" variant="secondary" data-test-id="popover-option-vegetarian">Vegetarian</pie-button>
                <pie-button size="xsmall" variant="secondary">Under 30 minutes</pie-button>
            </div>
        </pie-popover>
    </div>
    <p data-test-id="popover-status">Popover is closed</p>

    <pie-divider></pie-divider>

    <h2>PIE icon button trigger</h2>
    <p>
        A <code>pie-icon-button</code> has no visible text, so it names itself through
        <code> aria.label</code>. The trigger association and ARIA wiring are identical.
    </p>
    <div class="c-popover-anchor">
        <pie-icon-button id="popover-icon-trigger" data-test-id="popover-icon-trigger" variant="outline">
            <icon-filters></icon-filters>
        </pie-icon-button>
        <pie-popover id="popover-icon" data-test-id="popover-icon" trigger="popover-icon-trigger">
            <div class="c-popover-content">
                <pie-button size="xsmall" variant="secondary">Vegetarian</pie-button>
                <pie-button size="xsmall" variant="secondary">Under 30 minutes</pie-button>
            </div>
        </pie-popover>
    </div>
    <p data-test-id="popover-icon-status">Popover is closed</p>

    <pie-divider></pie-divider>

    <h2>Manual focus management</h2>
    <p>
        With <code>focusManagement="manual"</code> the popover leaves focus handling to the
        consumer: on <kbd>Escape</kbd> focus is not returned to the trigger.
    </p>
    <div class="c-popover-anchor">
        <pie-button id="popover-manual-trigger" data-test-id="popover-manual-trigger">Manual focus</pie-button>
        <pie-popover id="popover-manual" data-test-id="popover-manual" trigger="popover-manual-trigger" focusManagement="manual">
            <div class="c-popover-content">
                <pie-button size="xsmall" variant="secondary">An option</pie-button>
            </div>
        </pie-popover>
    </div>

    <pie-divider></pie-divider>

    <h2>CSS customisation (always open for visual regression)</h2>
    <p>
        The surface is styled through CSS custom properties. Here the background, padding, corner
        radius, box shadow and trigger offset are overridden.
    </p>
    <div class="c-popover-anchor">
        <pie-button id="popover-custom-trigger" data-test-id="popover-custom-trigger">Custom surface</pie-button>
        <pie-popover
            id="popover-custom"
            data-test-id="popover-custom"
            trigger="popover-custom-trigger"
            isOpen
            style="--popover-background-color: var(--dt-color-container-strong); --popover-padding: var(--dt-spacing-c); --popover-border-radius: var(--dt-radius-rounded-b); --popover-box-shadow: var(--dt-elevation-above-20); --popover-offset: var(--dt-spacing-c);"
        >
            <div class="c-popover-content">
                <p class="c-popover-content__text">A customised surface.</p>
                <pie-button size="xsmall" variant="secondary">An action</pie-button>
            </div>
        </pie-popover>
    </div>`;

// The icon-only trigger supplies its own name; `aria` is an object property, so it is set imperatively.
document.querySelector('#popover-icon-trigger').aria = { label: 'Filter options' };

// The popover requests a state change through its two events; the consumer applies it.
function wireControlledPopover({ panelId, statusSelector = null }) {
    const panel = document.querySelector(panelId);
    const status = statusSelector ? document.querySelector(statusSelector) : null;

    const renderStatus = () => {
        if (status) status.textContent = `Popover is ${panel.isOpen ? 'open' : 'closed'}`;
    };

    panel.addEventListener('pie-popover-open', () => {
        panel.isOpen = true;
        renderStatus();
    });
    panel.addEventListener('pie-popover-close', () => {
        panel.isOpen = false;
        renderStatus();
    });

    renderStatus();
}

wireControlledPopover({ panelId: '#popover-filter', statusSelector: '[data-test-id="popover-status"]' });
wireControlledPopover({ panelId: '#popover-icon', statusSelector: '[data-test-id="popover-icon-status"]' });
wireControlledPopover({ panelId: '#popover-manual' });
