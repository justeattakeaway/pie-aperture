'use client';

import NavigationLayout from "@/app/layout/navigation";
import { PieButton } from '@justeattakeaway/pie-webc/react/button.js';
import { PieDivider } from '@justeattakeaway/pie-webc/react/divider.js';
import { PieIconButton } from '@justeattakeaway/pie-webc/react/icon-button.js';
import { PiePopover } from '@justeattakeaway/pie-webc/react/popover.js';
import { IconFilters } from '@justeattakeaway/pie-icons-webc/dist/react/IconFilters.js';
import { type CSSProperties, useState } from "react";

// The trigger and popover must share a positioned wrapper so the surface is anchored to it.
const anchorStyle: CSSProperties = { position: 'relative', display: 'inline-block' };

// A vertical stack keeps the content controls from running together.
const contentStyle: CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--dt-spacing-b)',
};

// Wires the controlled-component contract: the popover requests a state change through its two
// events and the consumer applies it. The popover keeps aria-controls/aria-expanded on the trigger.
function useControlledPopover(initial = false) {
    const [isOpen, setIsOpen] = useState(initial);

    return {
        isOpen,
        onPiePopoverOpen: () => setIsOpen(true),
        onPiePopoverClose: () => setIsOpen(false),
    };
}

// The supported surface customisation API.
const customSurfaceStyle = {
    '--popover-background-color': 'var(--dt-color-container-strong)',
    '--popover-padding': 'var(--dt-spacing-c)',
    '--popover-border-radius': 'var(--dt-radius-rounded-b)',
    '--popover-box-shadow': 'var(--dt-elevation-above-20)',
    '--popover-offset': 'var(--dt-spacing-c)',
} as CSSProperties;

export default function Popover() {
    const basic = useControlledPopover();
    const icon = useControlledPopover();
    const manual = useControlledPopover();

    return (
        <NavigationLayout title="Popover">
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
        <div style={anchorStyle}>
            <PieButton id="popover-trigger" data-test-id="popover-trigger">Filters</PieButton>
            <PiePopover
                id="popover-filter"
                data-test-id="popover"
                trigger="popover-trigger"
                isOpen={basic.isOpen}
                onPiePopoverOpen={basic.onPiePopoverOpen}
                onPiePopoverClose={basic.onPiePopoverClose}
            >
                <div style={contentStyle}>
                    <p style={{ margin: 0 }}>Refine your results</p>
                    <PieButton size="xsmall" variant="secondary" data-test-id="popover-option-vegetarian">Vegetarian</PieButton>
                    <PieButton size="xsmall" variant="secondary">Under 30 minutes</PieButton>
                </div>
            </PiePopover>
        </div>
        <p data-test-id="popover-status">Popover is {basic.isOpen ? 'open' : 'closed'}</p>

        <PieDivider />

        <h2>PIE icon button trigger</h2>
        <p>
            A <code>pie-icon-button</code> has no visible text, so it names itself through
            <code> aria.label</code>. The trigger association and ARIA wiring are identical.
        </p>
        <div style={anchorStyle}>
            <PieIconButton
                id="popover-icon-trigger"
                data-test-id="popover-icon-trigger"
                variant="outline"
                aria={{ label: 'Filter options' }}
            >
                <IconFilters />
            </PieIconButton>
            <PiePopover
                id="popover-icon"
                data-test-id="popover-icon"
                trigger="popover-icon-trigger"
                isOpen={icon.isOpen}
                onPiePopoverOpen={icon.onPiePopoverOpen}
                onPiePopoverClose={icon.onPiePopoverClose}
            >
                <div style={contentStyle}>
                    <PieButton size="xsmall" variant="secondary">Vegetarian</PieButton>
                    <PieButton size="xsmall" variant="secondary">Under 30 minutes</PieButton>
                </div>
            </PiePopover>
        </div>
        <p data-test-id="popover-icon-status">Popover is {icon.isOpen ? 'open' : 'closed'}</p>

        <PieDivider />

        <h2>Manual focus management</h2>
        <p>
            With <code>focusManagement=&quot;manual&quot;</code> the popover leaves focus handling to the
            consumer: on <kbd>Escape</kbd> focus is not returned to the trigger.
        </p>
        <div style={anchorStyle}>
            <PieButton id="popover-manual-trigger" data-test-id="popover-manual-trigger">Manual focus</PieButton>
            <PiePopover
                id="popover-manual"
                data-test-id="popover-manual"
                trigger="popover-manual-trigger"
                focusManagement="manual"
                isOpen={manual.isOpen}
                onPiePopoverOpen={manual.onPiePopoverOpen}
                onPiePopoverClose={manual.onPiePopoverClose}
            >
                <div style={contentStyle}>
                    <PieButton size="xsmall" variant="secondary">An option</PieButton>
                </div>
            </PiePopover>
        </div>

        <PieDivider />

        <h2>CSS customisation (always open for visual regression)</h2>
        <p>
            The surface is styled through CSS custom properties. Here the background, padding, corner
            radius, box shadow and trigger offset are overridden.
        </p>
        <div style={anchorStyle}>
            <PieButton id="popover-custom-trigger" data-test-id="popover-custom-trigger">Custom surface</PieButton>
            <PiePopover
                id="popover-custom"
                data-test-id="popover-custom"
                trigger="popover-custom-trigger"
                style={customSurfaceStyle}
                isOpen
            >
                <div style={contentStyle}>
                    <p style={{ margin: 0 }}>A customised surface.</p>
                    <PieButton size="xsmall" variant="secondary">An action</PieButton>
                </div>
            </PiePopover>
        </div>
        </NavigationLayout>
    );
}
