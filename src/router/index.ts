import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import VehicleListView from '../views/vehicle/VehicleListView.vue'
import VehicleDetailView from '../views/vehicle/VehicleDetailView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/vehicles',
      name: 'vehicles',
      component: VehicleListView,
    },
    {
      path: '/vehicles/:id',
      name: 'VehicleDetail',
      component: VehicleDetailView,
    },
  ],
})

export default router
