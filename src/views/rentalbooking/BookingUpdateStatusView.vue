<script setup lang="ts">
import { ref, onMounted } from 'vue'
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

const statusOptions = [
  { label: '-- Select Status --', value: '' },
  { label: 'Upcoming', value: 'Upcoming' },
  { label: 'Ongoing', value: 'Ongoing' },
  { label: 'Done', value: 'Done' }
]

onMounted(async () => {
  const booking = await bookingStore.getBookingById(bookingId)
  if (booking) {
    currentStatus.value = booking.status
  } else {
    toast.error('Booking not found')
    router.push({ name: 'Bookings' })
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
      <h1 class="text-2xl font-bold text-green-600 mb-6 pb-2 border-b">Update Booking Status</h1>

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
            :options="statusOptions"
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
  </div>
</template>
