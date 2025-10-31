<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const handleNavigation = (route: string) => {
  router.push(route)
}

const isActive = (path: string) => {
  if (path === '/vehicles' && route.path.startsWith('/vehicles')) {
    return /^\/vehicles(\/.*)?$/.test(route.path);
  }
  if (path === '/bookings' && route.path.startsWith('/bookings')) {
    return /^\/bookings(\/.*)?$/.test(route.path);
  }
  return route.path === path
}
</script>

<template>
  <nav class="bg-white shadow-md sticky top-0 z-50 border-b border-gray-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <div class="flex-shrink-0">
          <router-link
            to="/"
            class="text-2xl font-bold text-green-600 focus:outline-none bg-transparent"
            style="background: none; border: none; padding: 0; cursor: pointer; text-decoration: none;"
          >
            Vehicle Rental App
          </router-link>
        </div>

        <div class="hidden md:flex items-center gap-2">
          <button
            @click="handleNavigation('/vehicles')"
            :class=" [
              'px-4 py-2 text-sm font-medium rounded-md transition-colors',
              isActive('/vehicles')
                ? 'bg-green-600 text-white'
                : 'text-green-600 hover:bg-green-50'
            ]"
          >
            Vehicles
          </button>
          <button
            @click="handleNavigation('/bookings')"
            :class=" [
              'px-4 py-2 text-sm font-medium rounded-md transition-colors',
              isActive('/bookings')
                ? 'bg-green-600 text-white'
                : 'text-green-600 hover:bg-green-50'
            ]"
          >
            Bookings
          </button>
        </div>

        <div class="md:hidden flex items-center gap-2">
          <button
            @click="handleNavigation('/vehicles')"
            :class=" [
              'px-3 py-1.5 text-xs font-medium rounded-md transition-colors',
              isActive('/vehicles')
                ? 'bg-green-600 text-white'
                : 'text-green-600 hover:bg-green-50'
            ]"
          >
            Vehicles
          </button>
          <button
            @click="handleNavigation('/bookings')"
            :class=" [
              'px-3 py-1.5 text-xs font-medium rounded-md transition-colors',
              isActive('/bookings')
                ? 'bg-green-600 text-white'
                : 'text-green-600 hover:bg-green-50'
            ]"
          >
            Bookings
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<style scoped>
nav {
  backdrop-filter: blur(10px);
}
</style>
