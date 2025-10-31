<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useBookingStore } from '../../stores/rentalbooking/rental.booking.store'
import VCard from '../../components/common/VCard.vue'
import VSelect from '../../components/common/VSelect.vue'
import VButton from '../../components/common/VButton.vue'
import VBookingChart from '../../components/rentalbooking/VBookingChart.vue'

const bookingStore = useBookingStore()
const selectedPeriod = ref<'monthly' | 'quarterly'>('monthly')
const selectedYear = ref(new Date().getFullYear())
const loading = ref(false)

const currentYear = new Date().getFullYear()
const yearOptions = computed(() => {
  const years = []
  for (let i = currentYear; i >= currentYear - 5; i--) {
    years.push({ label: String(i), value: i })
  }
  return years
})

const periodOptions = [
  { label: 'Monthly', value: 'monthly' },
  { label: 'Quarterly', value: 'quarterly' }
]

onMounted(async () => {
  await loadChartData()
})

const loadChartData = async () => {
  loading.value = true
  try {
    await bookingStore.fetchChartData(selectedPeriod.value, selectedYear.value)
    console.log('Data di store:', bookingStore.chartData)
  } finally {
    loading.value = false
  }
}

const handlePeriodChange = () => {
  loadChartData()
}

const handleYearChange = () => {
  loadChartData()
}
</script>

<template>
  <div class="min-h-screen py-8">
    <div class="max-w-5xl mx-auto">
      <VCard>
        <div class="pb-2 mb-6 border-b">
          <h1 class="text-2xl font-bold text-green-600">Booking Statistics</h1>
        </div>

        <div class="space-y-6">
          <div class="flex gap-4 items-end">
            <div class="flex-1">
              <label class="block text-sm font-medium text-gray-700 mb-2">Period</label>
              <VSelect
                v-model="selectedPeriod"
                :options="periodOptions"
                @update:model-value="handlePeriodChange"
              />
            </div>
            <div class="flex-1">
              <label class="block text-sm font-medium text-gray-700 mb-2">Year</label>
              <VSelect
                :model-value="String(selectedYear)"
                :options="yearOptions.map(y => ({ label: y.label, value: y.label }))"
                @update:model-value="(val) => { selectedYear = Number(val); handleYearChange() }"
              />
            </div>
          </div>

          <div v-if="loading" class="flex justify-center items-center py-12">
            <div class="text-center">
              <p class="text-gray-600">Loading chart data...</p>
            </div>
          </div>

          <div v-else>
            <VBookingChart
              :chart-data="bookingStore.chartData"
              :period="selectedPeriod"
              :year="selectedYear"
            />

            <div class="mt-4 border rounded-lg overflow-hidden">
              <div class="overflow-x-auto">
                <table class="min-w-full divide-y divide-gray-200">
                  <thead class="bg-gray-50">
                    <tr>
                      <th
                        v-for="item in bookingStore.chartData"
                        :key="item.label"
                        scope="col"
                        class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        {{ item.label }}
                      </th>
                    </tr>
                  </thead>
                  <tbody class="bg-white divide-y divide-gray-200">
                    <tr>
                      <td
                        v-for="item in bookingStore.chartData"
                        :key="item.label"
                        class="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-900"
                      >
                        {{ item.totalBookings }}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </VCard>
    </div>
  </div>
</template>
