<script setup lang="ts">
defineProps<{
  label: string
  value?: string | number | null
  valueClass?: string
}>()
</script>

<template>
  <div class="flex flex-col gap-y-1 py-2">
    <div class="text-gray-500 text-sm font-medium">{{ label }}</div>
    <div :class="['text-black text-lg font-semibold', valueClass]">
      <slot>{{ value }}</slot>
    </div>
  </div>
</template>
