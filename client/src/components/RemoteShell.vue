<template>
  <v-card
    class="remote-container mx-auto d-flex flex-column justify-space-between py-2"
    color="surface"
    elevation="12"
  >
    <!-- Top Header: TV Brand, Connection Status, Power, Settings -->
    <div>
      <slot name="header" />
      <v-divider class="my-1 border-opacity-25" />
    </div>

    <div style="height: 160px;">
      <slot name="apps" />
    </div>

    <!-- Main Remote Controls Body -->
    <div class="flex-grow-1 d-flex flex-column justify-start py-4">
      <slot name="controls" />
    </div>
  </v-card>
</template>

<script setup>
</script>
