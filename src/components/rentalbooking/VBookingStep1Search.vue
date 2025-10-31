<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { useListStore } from '../../stores/list/list.store'
import { useVehicleStore } from '../../stores/vehicle/vehicle.store'
import VInput from '../common/VInput.vue'
import VSelect from '../common/VSelect.vue'
import VCheckbox from '../common/VCheckbox.vue'
import VButton from '../common/VButton.vue'
import type { VehicleSearchRequest } from '../../interfaces/vehicle.interface'

const props = defineProps<{
  modelValue: VehicleSearchRequest
}>()

const emit = defineEmits(['update:modelValue', 'search'])

const listStore = useListStore()
const vehicleStore = useVehicleStore()

onMounted(() => {
  listStore.fetchLocations()
})

watch(() => props.modelValue, (newValue) => {
  const isEmpty = !newValue.pickUpLocation || 
                  !newValue.dropOffLocation || 
                  !newValue.pickUpTime || 
                  !newValue.dropOffTime ||
                  !newValue.capacityNeeded
  
  if (isEmpty && vehicleStore.availableVehicles.length > 0) {
    vehicleStore.clearSearchResults()
  }
}, { deep: true })

const handleSearch = () => {
  // Validate required fields
  if (!props.modelValue.pickUpLocation || 
      !props.modelValue.dropOffLocation || 
      !props.modelValue.pickUpTime || 
      !props.modelValue.dropOffTime ||
      !props.modelValue.capacityNeeded) {
    return
  }
  emit('search', props.modelValue)
}

const updateForm = (field: keyof VehicleSearchRequest, value: any) => {
  emit('update:modelValue', { ...props.modelValue, [field]: value })
}
</script>

<template>
  <div class="space-y-4">
    <div class="flex items-center">
      <h3 class="text-lg font-medium text-gray-900 mr-4">Include Driver?</h3>
      <VCheckbox
        :model-value="modelValue.includeDriver"
        @update:model-value="updateForm('includeDriver', $event)"
        id="includeDriver"
      />
    </div>

    <VSelect
      label="Pick-up Location"
      :model-value="modelValue.pickUpLocation"
      @update:model-value="updateForm('pickUpLocation', $event)"
      :options="listStore.locations.map(l => ({ value: l, label: l }))"
      placeholder="--Select--"
      required
    />
    <VSelect
      label="Drop-off Location"
      :model-value="modelValue.dropOffLocation"
      @update:model-value="updateForm('dropOffLocation', $event)"
      :options="listStore.locations.map(l => ({ value: l, label: l }))"
      placeholder="--Select--"
      required
    />
    <VInput
      label="Pick-up Time"
      type="datetime-local"
      :model-value="modelValue.pickUpTime"
      @update:model-value="updateForm('pickUpTime', $event)"
      placeholder="dd/mm/yyyy --:--"
      required
    />
    <VInput
      label="Drop-off Time"
      type="datetime-local"
      :model-value="modelValue.dropOffTime"
      @update:model-value="updateForm('dropOffTime', $event)"
      placeholder="dd/mm/yyyy --:--"
      required
    />
    <VInput
      label="Capacity Needed"
      type="number"
      :model-value="modelValue.capacityNeeded"
      @update:model-value="updateForm('capacityNeeded', Number($event))"
      required
    />

    <div>
      <label class="block text-sm font-medium text-gray-700 mb-1">Transmission:</label>
      <div class="flex items-center gap-4">
        <div class="flex items-center">
          <input
            id="manual"
            type="radio"
            value="Manual"
            :checked="modelValue.transmissionNeeded === 'Manual'"
            @change="updateForm('transmissionNeeded', 'Manual')"
            class="h-4 w-4 border-gray-300 text-green-600 focus:ring-green-500"
          />
          <label for="manual" class="ml-2 block text-sm text-gray-900">Manual</label>
        </div>
        <div class="flex items-center">
          <input
            id="automatic"
            type="radio"
            value="Automatic"
            :checked="modelValue.transmissionNeeded === 'Automatic'"
            @change="updateForm('transmissionNeeded', 'Automatic')"
            class="h-4 w-4 border-gray-300 text-green-600 focus:ring-green-500"
          />
          <label for="automatic" class="ml-2 block text-sm text-gray-900">Automatic</label>
        </div>
      </div>
    </div>

    <VButton @click="handleSearch" class="w-full" variant="success">
      Search for Vehicles
    </VButton>
  </div>
</template>
