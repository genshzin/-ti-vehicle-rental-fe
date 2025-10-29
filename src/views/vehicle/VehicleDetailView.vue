<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useVehicleStore } from '../../stores/vehicle/vehicle.store'
import VCard from '../../components/common/VCard.vue'
import VDetailItem from '../../components/common/VDetailItem.vue'
import VButton from '../../components/common/VButton.vue'
import VBadge from '../../components/common/VBadge.vue'

const route = useRoute()
const router = useRouter()
const vehicleStore = useVehicleStore()

onMounted(() => {
  if (route.params.id) {
    vehicleStore.getVehicleById(route.params.id as string)
  }
})

const vehicle = computed(() => vehicleStore.currentVehicle)

function goBack() {
  router.push({ name: 'vehicles' })
}

function handleUpdate() {
  router.push({ name: 'VehicleUpdate', params: { id: vehicle.value?.id } })
}

async function handleDelete() {
  if (vehicle.value?.id) {
    const confirmed = confirm('Yakin ingin menghapus kendaraan ini?')
    if (confirmed) {
      const success = await vehicleStore.deleteVehicle(vehicle.value.id)
      if (success) goBack()
    }
  }
}
</script>

<template>
  <div class="flex justify-center items-center min-h-[70vh] pt-10">
    <VCard class="w-full max-w-3xl">
      <template #header>
        <div class="flex justify-between items-center">
          <div class="text-xl font-semibold">Vehicle Details</div>
          <div class="flex gap-2">
            <VButton variant="success" @click="handleUpdate">Update Vehicle Details</VButton>
            <VButton variant="danger" @click="handleDelete">Delete Vehicle</VButton>
          </div>
        </div>
      </template>
      <div v-if="vehicle">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
          <div>
            <VDetailItem label="Vehicle ID" :value="vehicle.id" />
            <VDetailItem label="Vehicle Type" :value="vehicle.type" />
            <VDetailItem label="Vehicle Model" :value="vehicle.model" />
            <VDetailItem label="Location" :value="vehicle.location" />
            <VDetailItem label="Capacity" :value="vehicle.capacity + ' orang'" />
            <VDetailItem label="Fuel Type" :value="vehicle.fuelType" />
            <VDetailItem label="Status">
              <VBadge
                :variant="vehicle.status === 'Available'
                  ? 'success'
                  : vehicle.status === 'In Use'
                    ? 'warning'
                    : 'danger'"
              >
                {{ vehicle.status }}
              </VBadge>
            </VDetailItem>
          </div>
          <div>
            <VDetailItem label="Vendor Name" :value="vehicle.rentalVendorName" />
            <VDetailItem label="Vehicle Brand" :value="vehicle.brand" />
            <VDetailItem label="Vehicle Production Year" :value="vehicle.productionYear" />
            <VDetailItem label="License Plate" :value="vehicle.licencePlate" />
            <VDetailItem label="Transmission" :value="vehicle.transmission" />
            <VDetailItem
              label="Price per Day"
              :value="`Rp ${vehicle.price?.toLocaleString('id-ID', {minimumFractionDigits: 0})}`"
              valueClass="text-green-600 font-semibold"
            />
          </div>
        </div>
      </div>
      <template #footer>
        <div class="flex justify-center">
          <VButton variant="secondary" @click="goBack" class="w-full">
            Back
          </VButton>
        </div>
      </template>
    </VCard>
  </div>
</template>
