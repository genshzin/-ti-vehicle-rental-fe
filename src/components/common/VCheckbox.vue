<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  modelValue: boolean
  label?: string
  id?: string
}>()

const emit = defineEmits(['update:modelValue'])

const value = computed({
  get() {
    return props.modelValue
  },
  set(val) {
    emit('update:modelValue', val)
  }
})
</script>

<template>
  <div class="flex items-center">
    <input
      :id="id"
      type="checkbox"
      v-model="value"
      class="h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
    />
    <label v-if="label" :for="id" class="ml-2 block text-sm text-gray-900">
      {{ label }}
    </label>
  </div>
</template>
