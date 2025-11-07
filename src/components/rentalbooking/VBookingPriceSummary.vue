<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  totalPrice: number
  pickUpTime: string
  dropOffTime: string
}>()

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 2
  }).format(amount)
}

const rentalDays = computed(() => {
  if (!props.pickUpTime || !props.dropOffTime) return 0
  const start = new Date(props.pickUpTime)
  const end = new Date(props.dropOffTime)
  const diffTime = Math.abs(end.getTime() - start.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays > 0 ? diffDays : 1
})
</script>

<template>
  <div class="border rounded-lg p-4 space-y-2">
    <h3 class="text-lg font-semibold border-b border-black pb-2 mb-2">Booking Price Details</h3>
    <div class="flex justify-between text-sm">
      <span>Price per Day ({{ rentalDays }} day(s))</span>
      <span>{{ formatCurrency(totalPrice) }}</span>
    </div>
    <div class="flex justify-between font-bold text-lg border-t pt-2 mt-2">
      <span>Grand Total</span>
      <span class="text-green-600">{{ formatCurrency(totalPrice) }}</span>
    </div>
  </div>
</template>
