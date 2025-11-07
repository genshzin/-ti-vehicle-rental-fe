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
const showDeleteConfirm = ref(false)
const showDeleteSuccess = ref(false)

onMounted(async () => {
  if (route.params.id) {
    const booking = await bookingStore.getBookingById(route.params.id as string)
    if (!booking) {
      router.push({ name: 'NotFound' })
      return
    }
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
    hour12: false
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
  router.push({ name: 'BookingUpdateDetails', params: { id: booking.value?.id } })
}

function handleUpdateAddOns() {
  router.push({ name: 'BookingUpdateAddOns', params: { id: booking.value?.id } })
}

function handleUpdateStatus() {
  router.push({ name: 'BookingUpdateStatus', params: { id: booking.value?.id } })
}

function handleCancelBooking() {
  showDeleteConfirm.value = true
}

async function confirmDeleteBooking() {
  if (booking.value?.id) {
    showDeleteConfirm.value = false
    const success = await bookingStore.deleteBooking(booking.value.id)
    if (success) {
      showDeleteSuccess.value = true
    }
  }
}

function goBackFromSuccess() {
  showDeleteSuccess.value = false
  goBack()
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
          <div class="flex gap-2" v-if="booking && (booking.status === 'Upcoming' || booking.status === 'Ongoing')">
            <VButton v-if="booking.status === 'Upcoming'" variant="success" @click="handleUpdateBooking">Update Booking Details</VButton>
            <VButton v-if="booking.status === 'Upcoming'" variant="info" @click="handleUpdateAddOns">Update Add-Ons</VButton>
            <VButton variant="secondary" @click="handleUpdateStatus">Update Status</VButton>
            <VButton v-if="booking.status === 'Upcoming'" variant="danger" @click="handleCancelBooking">Cancel Booking</VButton>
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

    <VBaseModal
      :open="showDeleteConfirm"
      @update:open="showDeleteConfirm = $event"
      title="Confirm Cancel"
      size="sm"
    >
      <div class="text-gray-600">
        <p class="mb-2">Are you sure you want to cancel this booking?</p>
        <p class="text-sm text-gray-500">Booking ID: {{ booking?.id }}</p>
        <p class="text-sm text-gray-500">Vehicle: {{ booking?.vehicleId }}</p>
      </div>
      <template #footer>
        <VButton variant="secondary" @click="showDeleteConfirm = false">
          Cancel
        </VButton>
        <VButton variant="danger" @click="confirmDeleteBooking">
          Confirm Cancel
        </VButton>
      </template>
    </VBaseModal>

    <VBaseModal
      :open="showDeleteSuccess"
      @update:open="showDeleteSuccess = $event"
      title="Cancel Success"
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
        <p class="text-gray-700 font-semibold mb-1">Booking Successfully Cancelled</p>
        <p class="text-gray-500 text-sm">The booking has been removed from the system.</p>
      </div>
      <template #footer>
        <VButton variant="success" class="w-full" @click="goBackFromSuccess">
          Back to List
        </VButton>
      </template>
    </VBaseModal>
  </div>
</template>
