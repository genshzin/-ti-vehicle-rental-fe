<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useVehicleStore } from '../../stores/vehicle/vehicle.store'
import { useBookingStore } from '../../stores/rentalbooking/rental.booking.store'
import VBookingStep1Search from '../../components/rentalbooking/VBookingStep1Search.vue'
import VBookingPriceSummary from '../../components/rentalbooking/VBookingPriceSummary.vue'
import VButton from '../../components/common/VButton.vue'
import VCard from '../../components/common/VCard.vue'
import type { VehicleSearchRequest, AvailableVehicle } from '../../interfaces/vehicle.interface'
import type { BookingUpdateRequest } from '../../interfaces/rental.booking.interface'
import { toast } from 'vue-sonner'

const vehicleStore = useVehicleStore()
const bookingStore = useBookingStore()
const router = useRouter()
const route = useRoute()

const bookingId = route.params.id as string
const bookingStatus = ref('')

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

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 2
  }).format(amount)
}

const formatDateTimeForInput = (isoString: string) => {
  if (!isoString) return ''
  return isoString.slice(0, 16);
}

onMounted(async () => {
  vehicleStore.clearSearchResults()
  const booking = await bookingStore.getBookingById(bookingId)
  if (booking) {
    searchForm.value = {
      pickUpLocation: booking.pickUpLocation,
      dropOffLocation: booking.dropOffLocation,
      pickUpTime: formatDateTimeForInput(booking.pickUpTime),
      dropOffTime: formatDateTimeForInput(booking.dropOffTime),
      capacityNeeded: booking.capacityNeeded,
      transmissionNeeded: booking.transmissionNeeded,
      includeDriver: booking.includeDriver
    }
    bookingStatus.value = booking.status
  } else {
    // Redirect ke 404 jika booking tidak ditemukan
    router.push({ name: 'NotFound' })
  }
})

const handleSearch = async (params: VehicleSearchRequest) => {
  await vehicleStore.searchVehicles(params, bookingId)
  selectedVehicle.value = null
}

const selectVehicle = (vehicle: AvailableVehicle) => {
  selectedVehicle.value = vehicle
}

const updateBooking = async () => {
  if (!selectedVehicle.value) {
    toast.error('Please select a vehicle before updating.')
    return
  }

  const bookingData: BookingUpdateRequest = {
    vehicleId: selectedVehicle.value.id,
    pickUpLocation: searchForm.value.pickUpLocation,
    dropOffLocation: searchForm.value.dropOffLocation,
    pickUpTime: searchForm.value.pickUpTime,
    dropOffTime: searchForm.value.dropOffTime,
    includeDriver: searchForm.value.includeDriver,
    capacityNeeded: searchForm.value.capacityNeeded,
    transmissionNeeded: searchForm.value.transmissionNeeded,
    baseTotalPrice: selectedVehicle.value.totalPrice
  }

  const updatedBooking = await bookingStore.updateBooking(bookingId, bookingData)
  if (updatedBooking) {
    router.push({ name: 'BookingDetail', params: { id: updatedBooking.id } })
  }
}

const stepTitle = computed(() => {
  if (!vehicleStore.availableVehicles.length) {
    return 'Update Booking'
  }
  return 'Select a New Vehicle'
})
</script>

<template>
  <div class="mt-8">
    <VCard :maxWidth="'600px'">
      <div class="max-w-xl mx-auto">
        <h2 class="text-2xl font-semibold text-gray-800 mb-2">{{ stepTitle }}</h2>
        <hr class="mb-6" />
        <div v-if="bookingStatus === 'Upcoming'">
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
                  <VButton @click="updateBooking" class="w-full" variant="success">
                    Save Changes
                  </VButton>
                </div>
              </div>
              <div v-else class="text-center p-8 bg-gray-50 rounded-lg">
                <p class="text-gray-500">Please search for a vehicle to see available options.</p>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="text-center text-gray-500 py-8">
          Perubahan detail pesanan hanya bisa dilakukan jika status pesanan masih <b>Upcoming</b>.
        </div>
      </div>
    </VCard>
  </div>
</template>
