<script setup lang="ts">
import { computed, watch, ref, onMounted } from 'vue'
import type { BookingChartItem } from '../../interfaces/rental.booking.interface'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  BarController,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

interface Props {
  chartData: BookingChartItem[]
  period: 'monthly' | 'quarterly'
  year: number // <-- add year prop
}

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  BarController,
  Title,
  Tooltip,
  Legend
)

const chartCanvasId = computed(() => `bookingChart-${Date.now()}`)
const chartCanvas = ref<HTMLCanvasElement | null>(null)
let chartInstance: ChartJS | null = null

const props = defineProps<Props>()

const updateChart = () => {
  if (!chartCanvas.value) return

  const ctx = chartCanvas.value.getContext('2d')
  if (!ctx) return

  if (chartInstance) {
    chartInstance.destroy()
  }

  const labels = props.chartData.map(d => d.label)
  const data = props.chartData.map(d => d.totalBookings)

  chartInstance = new ChartJS(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: 'Reservations', // <-- changed label
          data,
          backgroundColor: '#10b981',
          borderColor: '#059669',
          borderWidth: 1,
          borderRadius: 4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'top',
          align: 'center', 
        },
        title: {
          display: true,
          text: `Booking Results (${props.period === 'monthly' ? 'Monthly' : 'Quarterly'}) for ${props.year}`, 
          align: 'start', 
          font: {
            size: 16,
            weight: 'bold'
          },
          padding: { bottom: 20 }
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            stepSize: 1,
          },
          title: {
            display: true,
            text: 'Number of Bookings' 
          }
        },
      },
    },
  })
}

onMounted(() => {
  updateChart()
})

watch(() => [props.chartData, props.year, props.period], () => {
  updateChart()
}, { deep: true })
</script>
<template>
  <div class="bg-white rounded-lg p-6">
    <canvas
      :id="chartCanvasId"
      ref="chartCanvas"
          ></canvas>
  </div>
</template>
<style scoped>
canvas {
  min-height: 300px; 
  max-height: 400px;
}
</style>