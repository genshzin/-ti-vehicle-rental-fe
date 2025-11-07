<template>
  <div class="min-h-screen bg-gray-50 flex flex-col justify-center items-center px-4">
    <div class="max-w-md w-full text-center">
      
      <div class="mb-8">
        <div class="text-9xl font-bold text-green-500 mb-4">404</div>
        <div class="w-24 h-1 bg-green-500 mx-auto rounded"></div>
      </div>
      
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-800 mb-4">
          Halaman Tidak Ditemukan
        </h1>
        <p class="text-gray-600 text-lg mb-6">
          Maaf, halaman yang Anda cari tidak dapat ditemukan. Mungkin halaman telah dipindahkan atau URL yang Anda masukkan salah.
        </p>
      </div>
      
      <div class="space-y-4">
        <VButton
          variant="success"
          size="lg"
          @click="goHome"
          class="w-full"
        >
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
          </svg>
          Kembali ke Beranda
        </VButton>
        
      </div>
      
    </div>
    
    <div class="absolute inset-0 -z-10 overflow-hidden">
      <div class="absolute -top-40 -right-32 w-80 h-80 bg-green-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
      <div class="absolute -bottom-40 -left-32 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import VButton from '../components/common/VButton.vue'

const router = useRouter()

const goHome = () => {
  router.push('/')
}
</script>