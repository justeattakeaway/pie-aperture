<template>
  <div>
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
      <pie-popover
        id="popover-filter"
        data-test-id="popover"
        trigger="popover-trigger"
        :isOpen="basicOpen"
        @pie-popover-open="basicOpen = true"
        @pie-popover-close="basicOpen = false"
      >
        <div class="c-popover-content">
          <p class="c-popover-content__text">Refine your results</p>
          <pie-button size="xsmall" variant="secondary" data-test-id="popover-option-vegetarian">Vegetarian</pie-button>
          <pie-button size="xsmall" variant="secondary">Under 30 minutes</pie-button>
        </div>
      </pie-popover>
    </div>
    <p data-test-id="popover-status">Popover is {{ basicOpen ? 'open' : 'closed' }}</p>

    <pie-divider></pie-divider>

    <h2>PIE icon button trigger</h2>
    <p>
      A <code>pie-icon-button</code> has no visible text, so it names itself through
      <code> aria.label</code>. The trigger association and ARIA wiring are identical.
    </p>
    <div class="c-popover-anchor">
      <pie-icon-button
        id="popover-icon-trigger"
        data-test-id="popover-icon-trigger"
        variant="outline"
        :aria="{ label: 'Filter options' }"
      >
        <icon-filters></icon-filters>
      </pie-icon-button>
      <pie-popover
        id="popover-icon"
        data-test-id="popover-icon"
        trigger="popover-icon-trigger"
        :isOpen="iconOpen"
        @pie-popover-open="iconOpen = true"
        @pie-popover-close="iconOpen = false"
      >
        <div class="c-popover-content">
          <pie-button size="xsmall" variant="secondary">Vegetarian</pie-button>
          <pie-button size="xsmall" variant="secondary">Under 30 minutes</pie-button>
        </div>
      </pie-popover>
    </div>
    <p data-test-id="popover-icon-status">Popover is {{ iconOpen ? 'open' : 'closed' }}</p>

    <pie-divider></pie-divider>

    <h2>Manual focus management</h2>
    <p>
      With <code>focusManagement="manual"</code> the popover leaves focus handling to the
      consumer: on <kbd>Escape</kbd> focus is not returned to the trigger.
    </p>
    <div class="c-popover-anchor">
      <pie-button id="popover-manual-trigger" data-test-id="popover-manual-trigger">Manual focus</pie-button>
      <pie-popover
        id="popover-manual"
        data-test-id="popover-manual"
        trigger="popover-manual-trigger"
        focusManagement="manual"
        :isOpen="manualOpen"
        @pie-popover-open="manualOpen = true"
        @pie-popover-close="manualOpen = false"
      >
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
        :style="customSurfaceStyle"
        isOpen
      >
        <div class="c-popover-content">
          <p class="c-popover-content__text">A customised surface.</p>
          <pie-button size="xsmall" variant="secondary">An action</pie-button>
        </div>
      </pie-popover>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { definePageMeta } from '#imports';
import '@justeattakeaway/pie-webc/components/button.js';
import '@justeattakeaway/pie-webc/components/divider.js';
import '@justeattakeaway/pie-webc/components/icon-button.js';
import '@justeattakeaway/pie-webc/components/popover.js';
import '@justeattakeaway/pie-icons-webc/dist/IconFilters.js';

definePageMeta({
    title: 'Popover',
});

const basicOpen = ref(false);
const iconOpen = ref(false);
const manualOpen = ref(false);

// The supported surface customisation API.
const customSurfaceStyle = {
    '--popover-background-color': 'var(--dt-color-container-strong)',
    '--popover-padding': 'var(--dt-spacing-c)',
    '--popover-border-radius': 'var(--dt-radius-rounded-b)',
    '--popover-box-shadow': 'var(--dt-elevation-above-20)',
    '--popover-offset': 'var(--dt-spacing-c)',
};
</script>

<style scoped>
.c-popover-anchor {
    position: relative;
    display: inline-block;
}

.c-popover-content {
    display: flex;
    flex-direction: column;
    gap: var(--dt-spacing-b);
}

.c-popover-content__text {
    margin: 0;
}
</style>
