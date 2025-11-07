<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useListStore } from '../../stores/list/list.store'
import { useVehicleStore } from '../../stores/vehicle/vehicle.store'
import VInput from '../common/VInput.vue'
import VSelect from '../common/VSelect.vue'
import VButton from '../common/VButton.vue'
import { toast } from 'vue-sonner'
import type { VehicleCreateRequest } from '../../interfaces/vehicle.interface'

const router = useRouter()
const listStore = useListStore()
const vehicleStore = useVehicleStore()

const form = ref<VehicleCreateRequest>({
  rentalVendorName: '',
  type: '',
  brand: '',
  model: '',
  productionYear: 0,
  location: '',
  licencePlate: '',
  capacity: 0,
  transmission: '',
  fuelType: '',
  price: 0,
})

const formErrors = ref<string[]>([])
const loading = ref(false)

onMounted(async () => {
  await listStore.fetchLocations()
  await listStore.fetchRentalVendors()
})

const vendorOptions = computed(() =>
  listStore.rentalVendors.map((vendor) => ({
    label: vendor.name,
    value: vendor.name,
  }))
)

const locationOptions = computed(() => {
  const selectedVendor = listStore.rentalVendors.find(v => v.name === form.value.rentalVendorName);
  const locations = selectedVendor ? selectedVendor.listOfLocations : [];
  return locations.map((name: string) => ({
    label: name,
    value: name,
  }));
});

// Watch untuk reset location ketika vendor berubah
watch(
  () => form.value.rentalVendorName,
  (newVendor, oldVendor) => {
    if (newVendor !== oldVendor && form.value.location) {
      // Cek apakah location yang dipilih sebelumnya tersedia di vendor baru
      const selectedVendor = listStore.rentalVendors.find(v => v.name === newVendor);
      const availableLocations = selectedVendor ? selectedVendor.listOfLocations : [];
      
      // Reset location jika tidak tersedia di vendor baru
      if (!availableLocations.includes(form.value.location)) {
        form.value.location = '';
      }
    }
  }
)

const handleCancel = () => {
  router.push('/vehicles')
}

const handleSave = async () => {
  formErrors.value = []
  loading.value = true
  try {
    const result = await vehicleStore.createVehicle(form.value)
    if (!result) {
      loading.value = false
      return
    }
    router.push('/vehicles')
  } catch (error) {
    formErrors.value = ['Gagal membuat kendaraan']
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow">
    <h1 class="text-2xl font-bold text-green-600 mb-6 pb-2 border-b border-black">Create a New Vehicle</h1>
    
    <form @submit.prevent="handleSave" class="space-y-6">
      <div>
        <label class="block text-sm font-bold text-green-600 mb-2">Rental Vendor</label>
        <VSelect
          v-model="form.rentalVendorName"
          :options="vendorOptions"
          placeholder="-- Select a Rental Vendor --"
        />
      </div>

      <div>
        <label class="block text-sm font-bold text-green-600 mb-2">Vehicle Type</label>
        <VSelect
          v-model="form.type"
          :options=" [
            { label: 'Sedan', value: 'Sedan' },
            { label: 'SUV', value: 'SUV' },
            { label: 'MPV', value: 'MPV' },
            { label: 'Luxury', value: 'Luxury' }
          ]"
          placeholder="-- Select a Vehicle Type --"
        />
      </div>

      <div>
        <label class="block text-sm font-bold text-green-600 mb-2">Vehicle Brand</label>
        <VInput
          v-model="form.brand"
          placeholder="e.g., Toyota"
          type="text"
        />
      </div>

      <div>
        <label class="block text-sm font-bold text-green-600 mb-2">Vehicle Model</label>
        <VInput
          v-model="form.model"
          placeholder="e.g., Avanza"
          type="text"
        />
      </div>

      <div>
        <label class="block text-sm font-bold text-green-600 mb-2">Production Year</label>
        <VInput
          v-model="form.productionYear"
          placeholder="e.g., 2023"
          type="number"
        />
      </div>

      <div>
        <label class="block text-sm font-bold text-green-600 mb-2">Location</label>
        <VSelect
          v-model="form.location"
          :options="locationOptions"
          :disabled="!form.rentalVendorName"
          :placeholder="!form.rentalVendorName ? '-- Select Rental Vendor First --' : '-- Select a Location --'"
        />
      </div>

      <div>
        <label class="block text-sm font-bold text-green-600 mb-2">License Plate</label>
        <VInput
          v-model="form.licencePlate"
          placeholder="e.g., AB 1234 CD"
          type="text"
        />
      </div>

      <div>
        <label class="block text-sm font-bold text-green-600 mb-2">Capacity</label>
        <VInput
          v-model="form.capacity"
          placeholder="e.g., 5"
          type="number"
        />
      </div>

      <div>
        <label class="block text-sm font-bold text-green-600 mb-2">Transmission</label>
        <VSelect
          v-model="form.transmission"
          :options="listStore.transmissionTypes"
          placeholder="-- Select a Transmission --"
        />
      </div>

      <div>
        <label class="block text-sm font-bold text-green-600 mb-2">Fuel Type</label>
        <VSelect
          v-model="form.fuelType"
          :options="listStore.fuelTypes"
          placeholder="-- Select a Fuel Type --"
        />
      </div>

      <div>
        <label class="block text-sm font-bold text-green-600 mb-2">Price per Day</label>
        <VInput
          v-model="form.price"
          placeholder="e.g., 500000"
          type="number"
        />
      </div>

      <div class="flex gap-3 pt-6">
        <VButton
          variant="secondary"
          size="md"
          @click="handleCancel"
          class="flex-1"
        >
          Cancel
        </VButton>
        <VButton
          variant="success"
          size="md"
          :loading="loading"
          @click="handleSave"
          class="flex-1"
        >
          Save
        </VButton>
      </div>
    </form>
  </div>
</template>
