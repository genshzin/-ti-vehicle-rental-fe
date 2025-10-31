<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBookingStore } from '../../stores/rentalbooking/rental.booking.store'
import { useListStore } from '../../stores/list/list.store'
import VCard from '../../components/common/VCard.vue'
import VBookingStep2AddOns from '../../components/rentalbooking/VBookingStep2AddOns.vue'
import { toast } from 'vue-sonner'

const route = useRoute()
const router = useRouter()
const bookingStore = useBookingStore()
const listStore = useListStore()

const bookingId = route.params.id as string
const selectedAddOns = ref<string[]>([])

onMounted(async () => {
  await listStore.fetchAddOns()
  const booking = await bookingStore.getBookingById(bookingId)
  if (booking) {
    selectedAddOns.value = booking.addOnNames || []
  }
})

const handleSave = async () => {
  const result = await bookingStore.updateBookingAddOns({
    bookingId,
    addOns: selectedAddOns.value
  })
  if (result) {
    toast.success('Add-ons updated successfully')
    router.push({ name: 'BookingDetail', params: { id: bookingId } })
  }
}

const handlePrevious = () => {
  router.push({ name: 'BookingDetail', params: { id: bookingId } })
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <VCard :maxWidth="'600px'">
      <h2 class="text-2xl font-semibold text-green-600 mb-6 pb-2 border-b">Update Booking Add-Ons</h2>
      <VBookingStep2AddOns
        v-model="selectedAddOns"
        @previous="handlePrevious"
        @save="handleSave"
      />
    </VCard>
  </div>
</template>
