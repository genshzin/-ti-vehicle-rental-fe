<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useVehicleStore } from '../stores/vehicle/vehicle.store'
import { useListStore } from '../stores/list/list.store'
import { useBookingStore } from '../stores/rentalbooking/rental.booking.store'
import VCard from '../components/common/VCard.vue'
import VButton from '../components/common/VButton.vue'

const router = useRouter()
const vehicleStore = useVehicleStore()
const listStore = useListStore()
const bookingStore = useBookingStore()

const vehicleCount = ref(0)
const vendorCount = ref(0)
const bookingCount = ref(0)

const goToVehicles = () => {
  router.push({ name: 'vehicles' })
}
const goToBookings = () => {
  router.push({ name: 'bookings' })
}

onMounted(async () => {
  await Promise.all([
    vehicleStore.fetchVehicles(),
    listStore.fetchRentalVendors(),
    bookingStore.fetchBookings()
  ])
  vehicleCount.value = vehicleStore.vehicles.length
  vendorCount.value = listStore.rentalVendors.length
  bookingCount.value = bookingStore.bookings.length
})
</script>

<template>
  <main class="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
    <!-- Hero Section -->
    <div class="relative overflow-hidden py-16 sm:py-24">
      <div class="absolute inset-0 -z-10">
        <div class="absolute top-0 right-0 w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div class="absolute bottom-0 left-0 w-96 h-96 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      </div>

      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Welcome to <span class="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Vehicle Rental</span>
          </h1>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            Find and book your ideal vehicle easily. Quick, reliable, and ready for your next adventure!
          </p>

          <h2 class="text-4xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mt-4 mb-2">
          <span> Platform Statistics</span>
          </h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <VCard>
            <div class="relative p-8 text-center">
              <div class="flex justify-center mb-4">
                <div class="p-3 bg-green-100 rounded-full">
                  <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                  </svg>
                </div>
              </div>
              <div class="text-5xl font-bold text-transparent bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text mb-2">
                {{ vehicleCount }}
              </div>
              <div class="text-sm font-semibold text-gray-600">Registered Vehicles</div>
            </div>
          </VCard>

          <VCard>
            <div class="relative p-8 text-center">
              <div class="flex justify-center mb-4">
                <div class="p-3 bg-emerald-100 rounded-full">
                  <svg class="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
                  </svg>
                </div>
              </div>
              <div class="text-5xl font-bold text-transparent bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text mb-2">
                {{ vendorCount }}
              </div>
              <div class="text-sm font-semibold text-gray-600">Registered Vendors</div>
            </div>
          </VCard>

          <VCard>
            <div class="relative p-8 text-center">
              <div class="flex justify-center mb-4">
                <div class="p-3 bg-teal-100 rounded-full">
                  <svg class="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
              </div>
              <div class="text-5xl font-bold text-transparent bg-gradient-to-r from-teal-600 to-green-600 bg-clip-text mb-2">
                {{ bookingCount }}
              </div>
              <div class="text-sm font-semibold text-gray-600">Bookings Made</div>
            </div>
          </VCard>
        </div>
        <div class="h-6"></div>

        <div class="flex flex-col sm:flex-row gap-4 justify-center mt-0">
          <VButton 
            variant="success"
            size="lg"
            @click="goToVehicles"
          >
            See Vehicles
          </VButton>
          <VButton 
            variant="success"
            size="lg"
            @click="goToBookings"
          >
            Book Rentals
          </VButton>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
</style>
