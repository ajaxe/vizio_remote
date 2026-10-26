<template>
  <div class="px-1 pt-1 pb-1" style="min-height:145px;">
    <div class="d-flex align-center justify-space-between px-3 mb-1">
      <span class="text-caption font-weight-bold text-medium-emphasis text-uppercase" style="letter-spacing: 1.2px;">
        Apps & Streaming
      </span>
      <span class="text-caption text-disabled">
        Scroll &rarr;
      </span>
    </div>

    <!-- Horizontal Side-Scrollable Row -->
    <v-slide-group
      show-arrows="always"
      class="py-1"
    >
      <v-slide-group-item
        v-for="app in apps"
        :key="app.id"
      >
        <v-card
          elevation="4"
          rounded="xl"
          class="ma-2 d-flex flex-column align-center justify-center overflow-hidden app-card"
          height="76"
          width="82"
          color="surface"
          :style="(!app.icon || failedIcons[app.id]) ? { borderTop: `3.5px solid ${app.color}` } : undefined"
          @click="$emit('launch', app)"
        >
          <img
            v-if="app.icon && !failedIcons[app.id]"
            :src="app.icon"
            :alt="app.name"
            :title="app.name"
            class="app-card-icon"
            loading="lazy"
            @error="failedIcons[app.id] = true"
          />
          <template v-else>
            <v-icon
              icon="mdi-play-box-multiple"
              :color="app.color"
              size="24"
              class="mb-1"
            />
            <span class="text-caption font-weight-bold text-center px-1 text-truncate" style="max-width: 76px; font-size: 0.72rem !important;">
              {{ app.name }}
            </span>
          </template>
        </v-card>
      </v-slide-group-item>
    </v-slide-group>
  </div>
</template>

<script setup>
import { ref } from 'vue';

/**
 * @typedef {Object} Props
 * @property {import('../../../types').VizioApp[]} apps
 */

defineProps({
  apps: {
    type: Array,
    default: () => []
  }
});

defineEmits(['launch']);

/** @type {import('vue').Ref<Record<string, boolean>>} */
const failedIcons = ref({});
</script>
