<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBookingStore } from '../../stores/rentalbooking/rental.booking.store'
import { useListStore } from '../../stores/list/list.store'
import VCard from '../../components/common/VCard.vue'
import VDetailItem from '../../components/common/VDetailItem.vue'
import VButton from '../../components/common/VButton.vue'
import VBadge from '../../components/common/VBadge.vue'
import VBaseModal from '../../components/common/VBaseModal.vue'

const route = useRoute()
const router = useRouter()
const bookingStore = useBookingStore()
const listStore = useListStore()

const showAddOnsModal = ref(false)

onMounted(async () => {
  if (route.params.id) {
    await bookingStore.getBookingById(route.params.id as string)
    await listStore.fetchAddOns()
  }
})

const booking = computed(() => bookingStore.currentBooking)

const formatDateTime = (isoString: string) => {
  if (!isoString) return '-'
  const date = new Date(isoString)
  return date.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'UTC'
  }).replace(',', '')
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount)
}

const getStatusVariant = (status: string) => {
  switch (status) {
    case 'Upcoming': return 'warning'
    case 'Ongoing': return 'success'
    case 'Done': return 'default'
    default: return 'default'
  }
}

function goBack() {
  router.push({ name: 'bookings' })
}

function handleUpdateBooking() {
  router.push({ name: 'BookingUpdate', params: { id: booking.value?.id } })
}

function handleUpdateAddOns() {
}

function handleUpdateStatus() {
}

function handleCancelBooking() {
  
}

function goToVehicleDetail(vehicleId: string) {
  router.push({ name: 'VehicleDetail', params: { id: vehicleId } })
}
</script>

<template>
  <div class="flex justify-center items-center min-h-[70vh] pt-10">
    <VCard class="w-full max-w-5xl">
      <template #header>
        <div class="flex justify-between items-center">
          <div class="text-xl font-semibold">Booking Details</div>
          <div class="flex gap-2">
            <VButton variant="success" @click="handleUpdateBooking">Update Booking Details</VButton>
            <VButton variant="info" @click="handleUpdateAddOns">Update Add-Ons</VButton>
            <VButton variant="secondary" @click="handleUpdateStatus">Update Status</VButton>
            <VButton variant="danger" @click="handleCancelBooking">Cancel Booking</VButton>
          </div>
        </div>
      </template>
      <div v-if="booking">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
          <div>
              <VDetailItem label="Booking ID" :value="booking.id" />
              <VDetailItem label="Pick Up Time" :value="formatDateTime(booking.pickUpTime)" />
              <VDetailItem label="Pick Up Location" :value="booking.pickUpLocation" />
              <VDetailItem label="Include Driver" :value="booking.includeDriver ? 'Yes' : 'No'" />
              <VDetailItem label="Total Price" :value="formatCurrency(booking.totalPrice)" valueClass="text-green-600 font-semibold" />
          </div>
          <div>
            <VDetailItem label="Vehicle ID">
              <a
                class="text-green-600 underline hover:text-green-800"
                @click.prevent="goToVehicleDetail(booking.vehicleId)"
                href="#"
              >
                {{ booking.vehicleId }}
              </a>
            </VDetailItem>
            <VDetailItem label="Drop Off Time" :value="formatDateTime(booking.dropOffTime)" />
            <VDetailItem label="Drop Off Location" :value="booking.dropOffLocation" />
            <VDetailItem label="Status">
                <VBadge :variant="getStatusVariant(booking.status)">
                    {{ booking.status }}
                </VBadge>
            </VDetailItem>
          </div>
        </div>
      </div>
      <template #footer>
        <div class="flex flex-col gap-2">
          <VButton variant="secondary" @click="showAddOnsModal = true" class="w-full">
            View Add-Ons
          </VButton>
          <VButton variant="secondary" @click="goBack" class="w-full">
            Back
          </VButton>
        </div>
      </template>
    </VCard>

    <VBaseModal
      :open="showAddOnsModal"
      @update:open="showAddOnsModal = $event"
      title="Selected Add-Ons"
      size="sm"
    >
      <div>
        <ul class="list-disc pl-6">
          <li v-for="addOn in booking?.addOnNames" :key="addOn">
            {{ addOn }}
          </li>
          <li v-if="!booking?.addOnNames || booking.addOnNames.length === 0" class="text-gray-500">
            No add-ons selected.
          </li>
        </ul>
      </div>
      <template #footer>
        <VButton variant="secondary" @click="showAddOnsModal = false" class="w-full">
          Close
        </VButton>
      </template>
    </VBaseModal>
  </div>
</template>
