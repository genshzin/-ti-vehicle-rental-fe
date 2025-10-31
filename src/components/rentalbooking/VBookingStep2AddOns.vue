<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useListStore } from '../../stores/list/list.store'
import VButton from '../common/VButton.vue'

const props = defineProps<{
  modelValue: string[]
}>()

const emit = defineEmits(['update:modelValue', 'previous', 'save'])

const listStore = useListStore()
const selectedAddOns = ref<string[]>([...props.modelValue])

watch(selectedAddOns, (newValue) => {
  emit('update:modelValue', newValue)
})

watch(
  () => props.modelValue,
  (newVal) => {
    selectedAddOns.value = [...newVal]
  }
)

onMounted(() => {
  listStore.fetchAddOns()
})

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 2
  }).format(amount)
}
</script>

<template>
  <div>
    <h3 class="text-lg font-medium text-gray-900 mb-4">Choose Add-Ons</h3>
    <div class="space-y-3">
      <div
        v-for="addOn in listStore.addOns"
        :key="addOn.name"
        class="flex items-center justify-between p-3 border rounded-md"
      >
        <div class="flex items-center">
          <input
            type="checkbox"
            :id="addOn.name"
            :value="addOn.name"
            v-model="selectedAddOns"
            class="h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
          />
          <label :for="addOn.name" class="ml-3 text-sm font-medium text-gray-700">
            {{ addOn.name }}
          </label>
        </div>
        <span class="text-sm font-semibold text-green-600">{{ formatCurrency(addOn.price) }}</span>
      </div>
    </div>
    <div class="flex justify-between mt-6">
      <VButton variant="secondary" @click="$emit('previous', selectedAddOns)">Previous</VButton>
      <VButton variant="success" @click="$emit('save')">Save</VButton>
    </div>
  </div>
</template>
