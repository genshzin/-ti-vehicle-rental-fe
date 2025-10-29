<script setup lang="ts">
import { ref, onMounted, h, watch } from 'vue'
import { createColumnHelper, type ColumnDef } from '@tanstack/vue-table'
import { useVehicleStore } from '../../stores/vehicle/vehicle.store'
import type { Vehicle } from '../../interfaces/vehicle.interface'
import VCard from '../../components/common/VCard.vue'
import VButton from '../../components/common/VButton.vue'
import VInput from '../../components/common/VInput.vue'
import VSelect from '../../components/common/VSelect.vue'
import VBadge from '../../components/common/VBadge.vue'
import VDataTable from '../../components/common/VDataTable.vue'
import { useRouter } from 'vue-router'

const vehicleStore = useVehicleStore()
const router = useRouter()

const searchQuery = ref('')
const selectedType = ref('')

const vehicleTypes = [
  { label: 'All Types', value: '' },
  { label: 'SUV', value: 'SUV' },
  { label: 'MPV', value: 'MPV' },
  { label: 'Luxury', value: 'Luxury' },
  { label: 'Sedan', value: 'Sedan' },
]

let debounceTimer: ReturnType<typeof setTimeout> | null = null
watch([searchQuery, selectedType], () => {
  if (debounceTimer) clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    vehicleStore.fetchVehicles(searchQuery.value, selectedType.value)
  }, 300)
})

const getStatusVariant = (status: string) => {
  switch (status.toLowerCase()) {
    case 'available': return 'success'
    case 'unavailable': return 'danger'
    case 'in use': return 'warning'
    default: return 'default'
  }
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount)
}

const columnHelper = createColumnHelper<Vehicle>()

const columns: any[] = [
  columnHelper.accessor((_, index) => index + 1, {
    id: 'no',
    header: 'No',
    cell: info => info.getValue(),
  }),
  columnHelper.accessor('id', {
    header: 'ID',
    cell: info => info.getValue(),
  }),
  columnHelper.accessor('type', {
    header: 'Type',
    cell: info => info.getValue(),
  }),
  columnHelper.accessor('brand', {
    header: 'Brand',
    cell: info => info.getValue(),
  }),
  columnHelper.accessor('model', {
    header: 'Model',
    cell: info => info.getValue(),
  }),
  columnHelper.accessor('capacity', {
    header: 'Capacity',
    cell: info => `${info.getValue()} seats`,
  }),
  columnHelper.accessor('status', {
    header: 'Status',
    cell: info => h(VBadge, { 
      variant: getStatusVariant(info.getValue()) 
    }, () => info.getValue()),
  }),
  columnHelper.accessor('price', {
    header: 'Price per Day',
    cell: info => formatCurrency(info.getValue()),
  }),
  columnHelper.display({
    id: 'actions',
    header: 'Action',
    cell: info => h(VButton, {
      variant: 'success',
      size: 'sm',
      onClick: () => handleViewDetail(info.row.original.id)
    }, () => 'Detail'),
  }),
]

const handleViewDetail = (vehicleId: string) => {
  router.push({ name: 'VehicleDetail', params: { id: vehicleId } })
}

const handleAddNewVehicle = () => {
  router.push({ name: 'VehicleCreate' })
}

onMounted(() => {
  vehicleStore.fetchVehicles()
})
</script>

<template>
  <div class="container mx-auto px-4 py-6">
  
    <VCard class="mb-6">
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div class="flex flex-col sm:flex-row gap-4 flex-1">
          <VButton 
            variant="success"
            @click="handleAddNewVehicle"
            class="sm:order-3 lg:order-1"
          >
            Add A New Vehicle
          </VButton>

          <VButton 
            variant="success"
            class="sm:order-4 lg:order-2"
          >
            Statistics
          </VButton>
        </div>

        <div class="flex flex-col sm:flex-row gap-4 lg:flex-1 lg:justify-end">
          <div class="sm:order-2 lg:order-1">
            <VInput
              v-model="searchQuery"
              type="search"
              placeholder="Search vehicles..."
              class="w-full sm:w-64"
            />
          </div>

          <div class="sm:order-1 lg:order-2">
            <VSelect
              v-model="selectedType"
              :options="vehicleTypes"
              placeholder="All Types"
              class="w-full sm:w-48"
            />
          </div>
        </div>
      </div>
    </VCard>

    <VCard>
      <template #header>
        <div class="flex items-center justify-between">
          <h2 class="text-lg font-semibold text-gray-900">Vehicle List</h2>
          <span class="text-sm text-gray-500">
            {{ vehicleStore.vehicles.length }} vehicles found
          </span>
        </div>
      </template>

      <VDataTable
        :data="vehicleStore.vehicles"
        :columns="columns"
        :page-size="10"
        :page-size-options="[5, 10, 20, 50]"
        :show-entries-per-page="true"
        :show-pagination="true"
      />
    </VCard>

    <div v-if="vehicleStore.loading" class="flex justify-center items-center py-8">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
    </div>
  </div>
</template>
