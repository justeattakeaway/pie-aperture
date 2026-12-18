<template>
  <div>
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
          <p class="c-popover-content__text" data-test-id="popover-filter-summary">{{ selectedFilters.length }} {{ selectedFilters.length === 1 ? 'filter' : 'filters' }} selected</p>
          <pie-checkbox :checked="selectedFilters.includes('vegetarian')" @change="updateFilter('vegetarian')" data-test-id="popover-option-vegetarian">Vegetarian</pie-checkbox>
          <pie-checkbox :checked="selectedFilters.includes('under-30')" @change="updateFilter('under-30')" data-test-id="popover-option-under-30">Under 30 minutes</pie-checkbox>
          <pie-checkbox :checked="selectedFilters.includes('gluten-free')" @change="updateFilter('gluten-free')" data-test-id="popover-option-gluten-free">Gluten free</pie-checkbox>
        </div>
      </pie-popover>
    </div>
    <p data-test-id="popover-status">Popover is {{ basicOpen ? 'open' : 'closed' }}</p>

    <pie-divider></pie-divider>

    <h2>Restaurant card actions</h2>
    <p>
      A named icon button opens actions aligned to the card’s inline end. The action menu uses
      <code> bottom-end</code> so it stays close to the card controls.
    </p>
    <div class="c-popover-anchor">
      <pie-icon-button
        id="popover-icon-trigger"
        data-test-id="popover-icon-trigger"
        variant="outline"
        :aria="{ label: 'Restaurant actions' }"
      >
        <icon-more-vertical></icon-more-vertical>
      </pie-icon-button>
      <pie-popover
        id="popover-icon"
        data-test-id="popover-icon"
        trigger="popover-icon-trigger"
        position="bottom-end"
        :isOpen="iconOpen"
        @pie-popover-open="iconOpen = true"
        @pie-popover-close="iconOpen = false"
      >
        <div class="c-popover-content">
          <pie-button size="xsmall" variant="secondary">Save restaurant</pie-button>
          <pie-button size="xsmall" variant="secondary">Share restaurant</pie-button>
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
          <pie-button size="xsmall" variant="secondary">Choose delivery instructions</pie-button>
        </div>
      </pie-popover>
    </div>

    <pie-divider></pie-divider>

    <h2>CSS customisation (always open for visual regression)</h2>
    <p>
      The surface is styled through CSS custom properties. Here the background, padding, corner
      radius, box shadow and trigger offset are overridden.
    </p>
    <div class="c-popover-anchor c-popover-anchor--top">
      <pie-button id="popover-custom-trigger" data-test-id="popover-custom-trigger">Custom surface</pie-button>
      <pie-popover
        id="popover-custom"
        data-test-id="popover-custom"
        trigger="popover-custom-trigger"
        position="top-end"
        :style="customSurfaceStyle"
        isOpen
      >
        <div class="c-popover-content">
          <p class="c-popover-content__text">Your restaurant is saved to Favourites.</p>
          <pie-button size="xsmall" variant="secondary">View favourites</pie-button>
        </div>
      </pie-popover>
    </div>

    <pie-divider></pie-divider>

    <h2>Field-width cuisine filters</h2>
    <p>
      A narrow search field can use the full width of its container while the long options list
      scrolls inside a height-constrained surface. Tab through the options to check focus visibility.
    </p>
    <div class="c-popover-anchor c-popover-anchor--wide c-popover-anchor--roomy">
      <pie-button id="popover-cuisine-trigger" data-test-id="popover-cuisine-trigger" type="button">Choose cuisines</pie-button>
      <pie-popover
        id="popover-cuisine"
        data-test-id="popover-cuisine"
        trigger="popover-cuisine-trigger"
        position="top-start"
        isOpen
        style="--popover-inline-size: 100%; --popover-min-inline-size: 0px; --popover-max-inline-size: 100%; --popover-max-block-size: 180px;"
      >
        <div class="c-popover-content" data-test-id="popover-cuisine-options">
          <pie-button v-for="(cuisine, index) in cuisines" :key="cuisine" size="xsmall" variant="secondary" isFullWidth :data-test-id="`popover-cuisine-${index}`">{{ cuisine }}</pie-button>
        </div>
      </pie-popover>
    </div>
    <pie-divider></pie-divider>
    <h2>Right-to-left placement</h2>
    <p>Start and end follow writing direction. This example uses Arabic content in an RTL container.</p>
    <div class="c-popover-anchor c-popover-anchor--top" dir="rtl">
      <pie-button id="popover-rtl-trigger" data-test-id="popover-rtl-trigger">خيارات التوصيل</pie-button>
      <pie-popover id="popover-rtl" data-test-id="popover-rtl" trigger="popover-rtl-trigger" position="top-end" isOpen>
        <div class="c-popover-content">
          <p class="c-popover-content__text">اختر طريقة الاستلام</p>
          <pie-button size="xsmall" variant="secondary">توصيل إلى المنزل</pie-button>
          <pie-button size="xsmall" variant="secondary">استلام من المطعم</pie-button>
        </div>
      </pie-popover>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { definePageMeta } from '#imports';
import '@justeattakeaway/pie-webc/components/button.js';
import '@justeattakeaway/pie-webc/components/checkbox.js';
import '@justeattakeaway/pie-webc/components/divider.js';
import '@justeattakeaway/pie-webc/components/icon-button.js';
import '@justeattakeaway/pie-webc/components/popover.js';
import '@justeattakeaway/pie-icons-webc/dist/IconMoreVertical.js';

definePageMeta({
    title: 'Popover',
});

const basicOpen = ref(false);
const iconOpen = ref(false);
const manualOpen = ref(false);
const selectedFilters = ref(['vegetarian']);
const updateFilter = (filter: string) => {
  selectedFilters.value = selectedFilters.value.includes(filter)
    ? selectedFilters.value.filter((item) => item !== filter)
    : [...selectedFilters.value, filter];
};
const cuisines = ['Italian', 'Japanese', 'Mexican', 'Indian', 'Thai', 'Greek', 'Korean', 'Lebanese'];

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
};
</script>

<style scoped>
.c-popover-anchor {
    position: relative;
    display: inline-block;
}

.c-popover-anchor--wide {
  inline-size: min(100%, 320px, calc(100vw - 32px));
}

.c-popover-anchor--top {
  padding-block-start: 180px;
}

.c-popover-anchor--roomy {
  padding-block-start: 240px;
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
