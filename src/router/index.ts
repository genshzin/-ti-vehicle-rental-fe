import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import VehicleListView from '../views/vehicle/VehicleListView.vue'
import VehicleDetailView from '../views/vehicle/VehicleDetailView.vue'
import VehicleCreateView from '../views/vehicle/VehicleCreateView.vue'
import VehicleUpdateView from '../views/vehicle/VehicleUpdateView.vue'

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
    {
      path: '/vehicles/:id/update',
      name: 'VehicleUpdate',
      component: VehicleUpdateView,
    },
    {
      path: '/vehicles/create',
      name: 'VehicleCreate',
      component: VehicleCreateView,
    },
  ],
})

export default router
