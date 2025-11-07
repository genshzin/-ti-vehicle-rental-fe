import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import VehicleListView from '../views/vehicle/VehicleListView.vue'
import VehicleDetailView from '../views/vehicle/VehicleDetailView.vue'
import VehicleCreateView from '../views/vehicle/VehicleCreateView.vue'
import VehicleUpdateView from '../views/vehicle/VehicleUpdateView.vue'
import BookingListView from '../views/rentalbooking/BookingListView.vue'
import BookingDetailView from '../views/rentalbooking/BookingDetailView.vue'
import BookingCreateView from '../views/rentalbooking/BookingCreateView.vue'
import BookingUpdateDetailsView from '../views/rentalbooking/BookingUpdateDetailsView.vue'
import BookingUpdateStatusView from '../views/rentalbooking/BookingUpdateStatusView.vue'
import BookingUpdateAddOnsView from '../views/rentalbooking/BookingUpdateAddOnsView.vue'
import BookingStatisticsView from '../views/rentalbooking/BookingStatisticsView.vue'
import NotFoundView from '../views/NotFoundView.vue'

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
    {
      path: '/bookings',
      name: 'bookings',
      component: BookingListView,
    },
    {
      path: '/bookings/:id',
      name: 'BookingDetail',
      component: BookingDetailView,
    },
    {
      path: '/bookings/create',
      name: 'BookingCreate',
      component: BookingCreateView,
    },
    {
      path: '/bookings/:id/update',
      name: 'BookingUpdateDetails',
      component: BookingUpdateDetailsView,
    },
    {
      path: '/bookings/:id/update-status',
      name: 'BookingUpdateStatus',
      component: BookingUpdateStatusView,
    },
    {
      path: '/bookings/:id/update-addons',
      name: 'BookingUpdateAddOns',
      component: BookingUpdateAddOnsView,
    },
    {
      path: '/bookings/statistics',
      name: 'BookingStatistics',
      component: BookingStatisticsView,
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: NotFoundView,
    },
  ],
})

export default router
