<script setup lang="ts">
import { onMounted } from 'vue'
import { useListStore } from '../../stores/list/list.store'
import VVehicleForm from '../../components/vehicle/VVehicleForm.vue'

const listStore = useListStore()

onMounted(async () => {
  await listStore.fetchAllLists()
})
</script>

<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <VVehicleForm />
  </div>
</template>
