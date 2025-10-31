<script setup lang="ts">
import { ref, onMounted, h, watch } from 'vue'
import { createColumnHelper } from '@tanstack/vue-table'
import { useBookingStore } from '../../stores/rentalbooking/rental.booking.store'
import type { Booking } from '../../interfaces/rental.booking.interface'
import VCard from '../../components/common/VCard.vue'
import VButton from '../../components/common/VButton.vue'
import VInput from '../../components/common/VInput.vue'
import VDataTable from '../../components/common/VDataTable.vue'
import VBadge from '../../components/common/VBadge.vue'
import { useRouter } from 'vue-router'

const bookingStore = useBookingStore()
const router = useRouter()

const searchQuery = ref('')

let debounceTimer: ReturnType<typeof setTimeout> | null = null
watch(searchQuery, () => {
  if (debounceTimer) clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    bookingStore.fetchBookings(searchQuery.value)
  }, 300)
})

onMounted(async () => {
  await bookingStore.fetchBookings()
})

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

const columnHelper = createColumnHelper<Booking>()
const columns: any[] = [
  columnHelper.accessor((_, index) => index + 1, {
    id: 'no',
    header: 'No',
    cell: info => info.getValue(),
  }),
  columnHelper.accessor('id', {
    header: 'Booking ID',
    cell: info => info.getValue(),
  }),
  columnHelper.accessor('vehicleId', {
    header: 'Vehicle ID',
    cell: info => info.getValue(),
  }),
  columnHelper.accessor('pickUpTime', {
    header: 'Pick Up Time',
    cell: info => formatDateTime(info.getValue()),
  }),
  columnHelper.accessor('dropOffTime', {
    header: 'Drop Off Time',
    cell: info => formatDateTime(info.getValue()),
  }),
  columnHelper.accessor('pickUpLocation', {
    header: 'Pick Up Location',
    cell: info => info.getValue(),
  }),
  columnHelper.accessor('status', {
    header: 'Status',
    cell: info => h(VBadge, { variant: getStatusVariant(info.getValue()) }, () => info.getValue()),
  }),
  columnHelper.accessor('totalPrice', {
    header: 'Total Price',
    cell: info => formatCurrency(info.getValue()),
  }),
  columnHelper.display({
    id: 'actions',
    header: 'Action',
    cell: info => h(VButton, {
      variant: 'success',
      size: 'sm',
      onClick: () => handleViewDetail(info.row.original.id)
    }, () => 'Detail'),
  }),
]

const handleViewDetail = (bookingId: string) => {
  router.push({ name: 'BookingDetail', params: { id: bookingId } })
}

const handleCreateBooking = () => {
  router.push({ name: 'BookingCreate' })
}

const handleStatistics = () => {
  router.push({ name: 'BookingStatistics' })
}
</script>

<template>
  <div class="container mx-auto px-4 py-6">
    <VCard class="mb-6">
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div class="flex flex-col sm:flex-row gap-4 flex-1">
          <VButton 
            variant="success"
            @click="handleCreateBooking"
            class="sm:order-3 lg:order-1"
          >
            Create A New Booking
          </VButton>
          <VButton 
            variant="success"
            @click="handleStatistics"
            class="sm:order-4 lg:order-2"
          >
            Statistics
          </VButton>
        </div>
        <div class="flex flex-col sm:flex-row gap-4 lg:flex-1 lg:justify-end">
          <div class="sm:order-2 lg:order-1">
            <VInput
              v-model="searchQuery"
              type="search"
              placeholder="Search bookings..."
              class="w-full sm:w-64"
            />
          </div>
        </div>
      </div>
    </VCard>
    <VCard>
      <template #header>
        <div class="flex items-center justify-between">
          <h2 class="text-lg font-semibold text-gray-900">Booking List</h2>
          <span class="text-sm text-gray-500">
            {{ bookingStore.bookings.length }} bookings found
          </span>
        </div>
      </template>
      <VDataTable
        :data="bookingStore.bookings"
        :columns="columns"
        :page-size="10"
        :page-size-options="[5, 10, 20, 50]"
        :show-entries-per-page="true"
        :show-pagination="true"
      />
    </VCard>
    <div v-if="bookingStore.loading" class="flex justify-center items-center py-8">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
    </div>
  </div>
</template>
