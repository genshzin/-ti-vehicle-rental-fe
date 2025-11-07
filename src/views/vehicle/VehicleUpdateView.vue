<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useListStore } from '../../stores/list/list.store'
import { useVehicleStore } from '../../stores/vehicle/vehicle.store'
import VVehicleUpdateForm from '../../components/vehicle/VVehicleUpdateForm.vue'

const route = useRoute()
const router = useRouter()
const listStore = useListStore()
const vehicleStore = useVehicleStore()

onMounted(async () => {
  await listStore.fetchAllLists()
  if (route.params.id) {
    const vehicle = await vehicleStore.getVehicleById(route.params.id as string)
    if (!vehicle) {
      router.push({ name: 'NotFound' })
    }
  }
})
</script>

<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <VVehicleUpdateForm />
  </div>
</template>
