'use client';

import NavigationLayout from "@/app/layout/navigation";
import { PieButton } from '@justeattakeaway/pie-webc/react/button.js';
import { PieCheckbox } from '@justeattakeaway/pie-webc/react/checkbox.js';
import { PieDivider } from '@justeattakeaway/pie-webc/react/divider.js';
import { PieIconButton } from '@justeattakeaway/pie-webc/react/icon-button.js';
import { PiePopover } from '@justeattakeaway/pie-webc/react/popover.js';
import { IconMoreVertical } from '@justeattakeaway/pie-icons-webc/dist/react/IconMoreVertical.js';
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
    '--popover-padding-block': 'var(--dt-spacing-c)',
    '--popover-padding-inline': 'var(--dt-spacing-c)',
    '--popover-border-radius': 'var(--dt-radius-rounded-b)',
    '--popover-box-shadow': 'var(--dt-elevation-above-20)',
    '--popover-offset': 'var(--dt-spacing-c)',
    '--popover-inline-size': '320px',
    '--popover-min-inline-size': '180px',
    '--popover-max-inline-size': '240px',
} as CSSProperties;

export default function Popover() {
    const basic = useControlledPopover();
    const icon = useControlledPopover();
    const manual = useControlledPopover();
    const [selectedFilters, setSelectedFilters] = useState(['vegetarian']);
    const updateFilter = (filter: string) => {
        setSelectedFilters((selected) => selected.includes(filter)
            ? selected.filter((item) => item !== filter)
            : [...selected, filter]);
    };

    return (
        <NavigationLayout title="Popover">
        <p>
            <strong>Note:</strong> pie-popover is a controlled component - the consumer owns
            <code> isOpen</code> and responds to the <code>pie-popover-open</code> and
            <code> pie-popover-close</code> events. The popover only requests a state change; it never
            changes <code>isOpen</code> itself. It opens below the trigger (bottom-start) and is
            anchored to a relatively positioned wrapper. It does not flip automatically or escape clipping containers, so
            leave room for the chosen placement and set a maximum inline size for narrow layouts.
        </p>

        <h2>Restaurant filters</h2>
        <p>
            A restaurant search keeps its dietary filters beside the results. The default
            <code> bottom-start</code> placement aligns the panel with the Filters button.
        </p>
        <p><strong>How to test:</strong></p>
        <ol>
            <li>Press <kbd>Tab</kbd> to the trigger, then <kbd>Enter</kbd> or <kbd>Space</kbd> to open.</li>
            <li>Tab into the content and change a dietary filter - the popover stays open.</li>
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
                    <p style={{ margin: 0 }} data-test-id="popover-filter-summary">{selectedFilters.length} {selectedFilters.length === 1 ? 'filter' : 'filters'} selected</p>
                    <PieCheckbox checked={selectedFilters.includes('vegetarian')} onChange={() => updateFilter('vegetarian')} data-test-id="popover-option-vegetarian">Vegetarian</PieCheckbox>
                    <PieCheckbox checked={selectedFilters.includes('under-30')} onChange={() => updateFilter('under-30')} data-test-id="popover-option-under-30">Under 30 minutes</PieCheckbox>
                    <PieCheckbox checked={selectedFilters.includes('gluten-free')} onChange={() => updateFilter('gluten-free')} data-test-id="popover-option-gluten-free">Gluten free</PieCheckbox>
                </div>
            </PiePopover>
        </div>
        <p data-test-id="popover-status">Popover is {basic.isOpen ? 'open' : 'closed'}</p>

        <PieDivider />

        <h2>Restaurant card actions</h2>
        <p>
            A named icon button opens actions aligned to the card’s inline end. The action menu uses
            <code> bottom-end</code> so it stays close to the card controls.
        </p>
        <div style={anchorStyle}>
            <PieIconButton
                id="popover-icon-trigger"
                data-test-id="popover-icon-trigger"
                variant="outline"
                aria={{ label: 'Restaurant actions' }}
            >
                <IconMoreVertical />
            </PieIconButton>
            <PiePopover
                id="popover-icon"
                data-test-id="popover-icon"
                trigger="popover-icon-trigger"
                position="bottom-end"
                isOpen={icon.isOpen}
                onPiePopoverOpen={icon.onPiePopoverOpen}
                onPiePopoverClose={icon.onPiePopoverClose}
            >
                <div style={contentStyle}>
                    <PieButton size="xsmall" variant="secondary">Save restaurant</PieButton>
                    <PieButton size="xsmall" variant="secondary">Share restaurant</PieButton>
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
                    <PieButton size="xsmall" variant="secondary">Choose delivery instructions</PieButton>
                </div>
            </PiePopover>
        </div>

        <PieDivider />

        <h2>CSS customisation (always open for visual regression)</h2>
        <p>
            The surface is styled through CSS custom properties. Here the background, padding, corner
            radius, box shadow and trigger offset are overridden.
        </p>
        <div style={{ ...anchorStyle, paddingBlockStart: '180px' }}>
            <PieButton id="popover-custom-trigger" data-test-id="popover-custom-trigger">Custom surface</PieButton>
            <PiePopover
                id="popover-custom"
                data-test-id="popover-custom"
                trigger="popover-custom-trigger"
                position="top-end"
                style={customSurfaceStyle}
                isOpen
            >
                <div style={contentStyle}>
                    <p style={{ margin: 0 }}>Your restaurant is saved to Favourites.</p>
                    <PieButton size="xsmall" variant="secondary">View favourites</PieButton>
                </div>
            </PiePopover>
        </div>

        <PieDivider />

        <h2>Field-width cuisine filters</h2>
        <p>
            A narrow search field can use the full width of its container while the long options list
            scrolls inside a height-constrained surface. Tab through the options to check focus visibility.
        </p>
        <div style={{ ...anchorStyle, inlineSize: 'min(100%, 320px, calc(100vw - 32px))', paddingBlockStart: '240px' }}>
            <PieButton id="popover-cuisine-trigger" data-test-id="popover-cuisine-trigger" type="button">Choose cuisines</PieButton>
            <PiePopover
                id="popover-cuisine"
                data-test-id="popover-cuisine"
                trigger="popover-cuisine-trigger"
                position="top-start"
                isOpen
                style={{
                    '--popover-inline-size': '100%',
                    '--popover-min-inline-size': '0px',
                    '--popover-max-inline-size': '100%',
                    '--popover-max-block-size': '180px',
                } as CSSProperties}
            >
                <div style={contentStyle} data-test-id="popover-cuisine-options">
                    {['Italian', 'Japanese', 'Mexican', 'Indian', 'Thai', 'Greek', 'Korean', 'Lebanese'].map((cuisine, index) => (
                        <PieButton key={cuisine} size="xsmall" variant="secondary" isFullWidth data-test-id={`popover-cuisine-${index}`}>{cuisine}</PieButton>
                    ))}
                </div>
            </PiePopover>
        </div>
        <PieDivider />
        <h2>Right-to-left placement</h2>
        <p>Start and end follow writing direction. This example uses Arabic content in an RTL container.</p>
        <div style={{ ...anchorStyle, paddingBlockStart: '180px' }} dir="rtl">
            <PieButton id="popover-rtl-trigger" data-test-id="popover-rtl-trigger">خيارات التوصيل</PieButton>
            <PiePopover id="popover-rtl" data-test-id="popover-rtl" trigger="popover-rtl-trigger" position="top-end" isOpen>
                <div style={contentStyle}>
                    <p style={{ margin: 0 }}>اختر طريقة الاستلام</p>
                    <PieButton size="xsmall" variant="secondary">توصيل إلى المنزل</PieButton>
                    <PieButton size="xsmall" variant="secondary">استلام من المطعم</PieButton>
                </div>
            </PiePopover>
        </div>
        </NavigationLayout>
    );
}
