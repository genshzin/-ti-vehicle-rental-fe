<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useVehicleStore } from '../../stores/vehicle/vehicle.store'
import VCard from '../../components/common/VCard.vue'
import VDetailItem from '../../components/common/VDetailItem.vue'
import VButton from '../../components/common/VButton.vue'
import VBadge from '../../components/common/VBadge.vue'
import VBaseModal from '../../components/common/VBaseModal.vue'

const route = useRoute()
const router = useRouter()
const vehicleStore = useVehicleStore()

const showDeleteConfirm = ref(false)
const showDeleteSuccess = ref(false)

onMounted(async () => {
  if (route.params.id) {
    const vehicle = await vehicleStore.getVehicleById(route.params.id as string)
    if (!vehicle) {
      router.push({ name: 'NotFound' })
    }
  }
})

const vehicle = computed(() => vehicleStore.currentVehicle)

function goBack() {
  router.push({ name: 'vehicles' })
}

function handleUpdate() {
  router.push({ name: 'VehicleUpdate', params: { id: vehicle.value?.id } })
}

function openDeleteConfirm() {
  showDeleteConfirm.value = true
}

async function confirmDelete() {
  if (vehicle.value?.id) {
    showDeleteConfirm.value = false
    const success = await vehicleStore.deleteVehicle(vehicle.value.id)
    if (success) {
      showDeleteSuccess.value = true
    }
  }
}

function goBackFromSuccess() {
  showDeleteSuccess.value = false
  goBack()
}
</script>

<template>
  <div class="flex justify-center items-center min-h-[70vh] pt-10">
    <VCard class="w-full max-w-3xl">
      <template #header>
        <div class="flex justify-between items-center">
          <div class="text-xl font-semibold">Vehicle Details</div>
          <div class="flex gap-2" v-if="vehicle?.status?.toLowerCase() !== 'in use'">
            <VButton variant="success" @click="handleUpdate">Update Vehicle Details</VButton>
            <VButton variant="danger" @click="openDeleteConfirm">Delete Vehicle</VButton>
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

    <VBaseModal
      :open="showDeleteConfirm"
      @update:open="showDeleteConfirm = $event"
      title="Confirm Delete"
      size="sm"
    >
      <div class="text-gray-600">
        <p class="mb-2">Apakah Anda yakin ingin menghapus kendaraan ini?</p>
        <p class="text-sm text-gray-500">{{ vehicle?.brand }} {{ vehicle?.model }} ({{ vehicle?.licencePlate }})</p>
      </div>
      <template #footer>
        <VButton
          variant="secondary"
          @click="showDeleteConfirm = false"
        >
          Cancel
        </VButton>
        <VButton
          variant="danger"
          @click="confirmDelete"
        >
          Delete
        </VButton>
      </template>
    </VBaseModal>

    <VBaseModal
      :open="showDeleteSuccess"
      @update:open="showDeleteSuccess = $event"
      title="Delete Success"
      size="sm"
      :closable="false"
    >
      <div class="text-center">
        <div class="mb-4 flex justify-center">
          <div class="rounded-full bg-green-100 p-3">
            <svg class="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 13l4 4L19 7"
              ></path>
            </svg>
          </div>
        </div>
        <p class="text-gray-700 font-semibold mb-1">Kendaraan Berhasil Dihapus</p>
        <p class="text-gray-500 text-sm">Data kendaraan telah dihapus dari sistem</p>
      </div>
      <template #footer>
        <VButton
          variant="success"
          class="w-full"
          @click="goBackFromSuccess"
        >
          Kembali ke Daftar
        </VButton>
      </template>
    </VBaseModal>
  </div>
</template>
