<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useListStore } from '../../stores/list/list.store'
import { useVehicleStore } from '../../stores/vehicle/vehicle.store'
import VVehicleUpdateForm from '../../components/vehicle/VVehicleUpdateForm.vue'

const route = useRoute()
const listStore = useListStore()
const vehicleStore = useVehicleStore()

onMounted(async () => {
  await listStore.fetchAllLists()
  if (route.params.id) {
    await vehicleStore.getVehicleById(route.params.id as string)
  }
})
</script>

<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <VVehicleUpdateForm />
  </div>
</template>
