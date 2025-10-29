<script setup lang="ts">
const props = defineProps<{
  maxWidth?: string
}>()
</script>

<template>
  <div
    class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
    :style="props.maxWidth ? { maxWidth: props.maxWidth, marginLeft: 'auto', marginRight: 'auto' } : {}"
  >
    <div v-if="$slots.header" class="px-6 py-4 bg-gray-50 border-b border-gray-200">
      <slot name="header" />
    </div>
    <div class="p-6">
      <slot />
    </div>
    <div v-if="$slots.footer" class="px-6 py-4 border-t border-gray-200">
      <slot name="footer" />
    </div>
  </div>
</template>
