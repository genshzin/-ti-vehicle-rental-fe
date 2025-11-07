<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBookingStore } from '../../stores/rentalbooking/rental.booking.store'
import VCard from '../../components/common/VCard.vue'
import VInput from '../../components/common/VInput.vue'
import VSelect from '../../components/common/VSelect.vue'
import VButton from '../../components/common/VButton.vue'
import type { BookingStatusUpdateRequest } from '../../interfaces/rental.booking.interface'
import { toast } from 'vue-sonner'

const bookingStore = useBookingStore()
const router = useRouter()
const route = useRoute()


const bookingId = route.params.id as string
const currentStatus = ref('')
const newStatus = ref('')
const bookingStatus = ref('')

const statusOptions = [
  { label: '-- Select Status --', value: '' },
  { label: 'Upcoming', value: 'Upcoming' },
  { label: 'Ongoing', value: 'Ongoing' },
  { label: 'Done', value: 'Done' }
]

// Compute available status options based on current status
const availableStatusOptions = computed(() => {
  if (currentStatus.value === 'Upcoming') {
    return statusOptions.filter(opt => opt.value === '' || opt.value === 'Ongoing')
  } else if (currentStatus.value === 'Ongoing') {
    return statusOptions.filter(opt => opt.value === '' || opt.value === 'Done')
  }
  return []
})

onMounted(async () => {
  const booking = await bookingStore.getBookingById(bookingId)
  if (booking) {
    currentStatus.value = booking.status
    bookingStatus.value = booking.status
  } else {
    // Redirect ke 404 jika booking tidak ditemukan
    router.push({ name: 'NotFound' })
  }
})

const handleCancel = () => {
  router.push({ name: 'bookings' })
}

const handleSave = async () => {
  if (!newStatus.value) {
    toast.error('Please select a new status')
    return
  }

  if (newStatus.value === currentStatus.value) {
    toast.warning('New status is the same as current status')
    return
  }

  const statusData: BookingStatusUpdateRequest = {
    bookingId: bookingId,
    newStatus: newStatus.value
  }

  const result = await bookingStore.updateBookingStatus(statusData)
  if (result) {
    router.push({ name: 'BookingDetail', params: { id: bookingId } })
  }
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow">
      <h1 class="text-2xl font-bold text-green-600 mb-6 pb-2 border-b border-black">Update Booking Status</h1>
      <div v-if="bookingStatus === 'Upcoming' || bookingStatus === 'Ongoing'">
        <div class="space-y-6">
          <div>
            <label class="block text-sm font-bold text-green-600 mb-2">
              Booking ID
            </label>
            <VInput
              v-model="bookingId"
              type="text"
              disabled
            />
          </div>
          <div>
            <label class="block text-sm font-bold text-green-600 mb-2">
              Current Status
            </label>
            <VInput
              v-model="currentStatus"
              type="text"
              disabled
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Select new status:
            </label>
            <label class="block text-sm font-bold text-green-600 mb-2">
              New Status
            </label>
            <VSelect
              v-model="newStatus"
              :options="availableStatusOptions"
              placeholder="-- Select Status --"
            />
          </div>
        </div>
        <div class="flex gap-3 pt-6">
          <VButton
            @click="handleCancel"
            variant="secondary"
            size="md"
            class="flex-1"
          >
            Cancel
          </VButton>
          <VButton
            @click="handleSave"
            variant="success"
            size="md"
            class="flex-1"
          >
            Save
          </VButton>
        </div>
      </div>
      <div v-else class="text-center text-gray-500 py-8">
        Perubahan status hanya bisa dilakukan jika status pesanan masih <b>Upcoming</b> atau <b>Ongoing</b>.
      </div>
    </div>
  </div>
</template>
