<script setup lang="ts">
interface Props {
  open: boolean
  title: string
  size?: 'sm' | 'md' | 'lg'
  closable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  closable: true,
})

const emit = defineEmits<{
  'update:open': [value: boolean]
}>()

const sizeClasses = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
}

const handleBackdropClick = () => {
  if (props.closable) {
    emit('update:open', false)
  }
}

const handleCloseClick = () => {
  if (props.closable) {
    emit('update:open', false)
  }
}
</script>

<template>
  <div v-if="open" class="fixed inset-0 z-50 flex items-center justify-center">
    <div
      class="absolute inset-0 bg-black/30"
      @click="handleBackdropClick"
    ></div>

    <div :class="['relative bg-white rounded-lg shadow-lg p-6', sizeClasses[size]]">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-xl font-bold text-gray-900">{{ title }}</h2>
        <button
          v-if="closable"
          @click="handleCloseClick"
          class="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            ></path>
          </svg>
        </button>
      </div>

      <div class="mb-6">
        <slot />
      </div>

      <div class="flex gap-3 justify-end">
        <slot name="footer" />
      </div>
    </div>
  </div>
</template>
