<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useVehicleStore } from '../../stores/vehicle/vehicle.store'
import { useBookingStore } from '../../stores/rentalbooking/rental.booking.store'
import VBookingStep1Search from '../../components/rentalbooking/VBookingStep1Search.vue'
import VBookingStep2AddOns from '../../components/rentalbooking/VBookingStep2AddOns.vue'
import VBookingPriceSummary from '../../components/rentalbooking/VBookingPriceSummary.vue'
import VButton from '../../components/common/VButton.vue'
import VCard from '../../components/common/VCard.vue'
import type { VehicleSearchRequest, AvailableVehicle } from '../../interfaces/vehicle.interface'
import type { BookingCreateRequest } from '../../interfaces/rental.booking.interface'

const vehicleStore = useVehicleStore()
const bookingStore = useBookingStore()
const router = useRouter()

const currentStep = ref(1)
const searchForm = ref<VehicleSearchRequest>({
  pickUpLocation: '',
  dropOffLocation: '',
  pickUpTime: '',
  dropOffTime: '',
  capacityNeeded: 0,
  transmissionNeeded: 'Automatic',
  includeDriver: false
})
const selectedVehicle = ref<AvailableVehicle | null>(null)
const selectedAddOns = ref<string[]>([])

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 2
  }).format(amount)
}

onMounted(() => {
  // Clear search results when starting a fresh booking
  vehicleStore.clearSearchResults()
  selectedVehicle.value = null
})

const handleSearch = async (params: VehicleSearchRequest) => {
  await vehicleStore.searchVehicles(params)
}

const selectVehicle = (vehicle: AvailableVehicle) => {
  selectedVehicle.value = vehicle
}

const proceedToAddOns = () => {
  if (selectedVehicle.value) {
    currentStep.value = 2
  }
}

const goBackToSearch = () => {
  currentStep.value = 1
  selectedVehicle.value = null
  // Don't clear search results when going back from add-ons
}

const saveBooking = async () => {
  if (!selectedVehicle.value) return

  const bookingData: BookingCreateRequest = {
    vehicleId: selectedVehicle.value.id,
    pickUpLocation: searchForm.value.pickUpLocation,
    dropOffLocation: searchForm.value.dropOffLocation,
    pickUpTime: searchForm.value.pickUpTime,
    dropOffTime: searchForm.value.dropOffTime,
    includeDriver: searchForm.value.includeDriver,
    addOns: selectedAddOns.value,
    capacityNeeded: searchForm.value.capacityNeeded,
    transmissionNeeded: searchForm.value.transmissionNeeded,
    baseTotalPrice: selectedVehicle.value.totalPrice
  }

  const newBooking = await bookingStore.createBooking(bookingData)
  if (newBooking) {
    router.push({ name: 'BookingDetail', params: { id: newBooking.id } })
  }
}

const stepTitle = computed(() => {
  if (currentStep.value === 1 && !vehicleStore.availableVehicles.length) {
    return 'Create a New Booking'
  }
  if (currentStep.value === 1 && vehicleStore.availableVehicles.length) {
    return 'Available Vehicles'
  }
  if (currentStep.value === 2) {
    return 'Create a New Booking'
  }
  return 'Create a New Booking'
})
</script>

<template>
  <div class="mt-8">
    <VCard :maxWidth="'600px'">
      <div class="max-w-xl mx-auto">
        <h2 class="text-2xl font-semibold text-gray-800 mb-2">{{ stepTitle }}</h2>
        <hr class="mb-6" />

        <div v-if="currentStep === 1">
          <div class="space-y-8">
            <div>
              <VBookingStep1Search v-model="searchForm" @search="handleSearch" />
            </div>

            <div>
              <div v-if="vehicleStore.loading" class="text-center p-8">
                <p>Searching for vehicles...</p>
              </div>
              <div v-else-if="vehicleStore.availableVehicles.length > 0">
                <div class="space-y-4">
                  <div
                    v-for="vehicle in vehicleStore.availableVehicles"
                    :key="vehicle.id"
                    @click="selectVehicle(vehicle)"
                    :class="[
                      'p-4 border rounded-lg cursor-pointer transition-all',
                      selectedVehicle?.id === vehicle.id
                        ? 'bg-green-50 border-green-500 ring-2 ring-green-500'
                        : 'bg-white hover:bg-gray-50 border-gray-300'
                    ]"
                  >
                    <h4 class="font-bold">{{ vehicle.brand }} {{ vehicle.model }} ({{ vehicle.type }})</h4>
                    <p class="text-sm text-gray-600">Vendor: {{ vehicle.rentalVendorName }}</p>
                    <p class="text-lg font-semibold text-green-600 mt-2">
                      Total Price: {{ formatCurrency(vehicle.totalPrice) }}
                    </p>
                  </div>
                </div>

                <div v-if="selectedVehicle && searchForm" class="mt-6 space-y-4">
                  <VBookingPriceSummary
                    :total-price="selectedVehicle.totalPrice"
                    :pick-up-time="searchForm.pickUpTime"
                    :drop-off-time="searchForm.dropOffTime"
                  />
                  <VButton @click="proceedToAddOns" class="w-full" variant="info">
                    Proceed to Add-ons
                  </VButton>
                </div>
              </div>
              <div v-else class="text-center p-8 bg-gray-50 rounded-lg">
                <p class="text-gray-500">Please search for a vehicle to see available options.</p>
              </div>
            </div>
          </div>
        </div>

        <div v-if="currentStep === 2">
          <VBookingStep2AddOns
            v-model="selectedAddOns"
            @previous="goBackToSearch"
            @save="saveBooking"
          />
        </div>
      </div>
    </VCard>
  </div>
</template>
