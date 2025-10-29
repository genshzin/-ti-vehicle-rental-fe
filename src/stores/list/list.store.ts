import { defineStore } from 'pinia';
import axios from 'axios';
import { toast } from 'vue-sonner';
import type { LocationList, AddOnList, RentalVendorList } from '../../interfaces/list.interface';

const baseListUrl = import.meta.env.VITE_API_URL + '/list';

export const useListStore = defineStore('list', {
  state: () => ({
    locations: [] as LocationList,
    addOns: [] as AddOnList,
    rentalVendors: [] as RentalVendorList,
    loading: false,
    error: null as string | null,
    vehicleTypes: [] as { label: string; value: string }[],
    transmissionTypes: [
      { label: 'Manual', value: 'Manual' },
      { label: 'Automatic', value: 'Automatic' }
    ] as { label: string; value: string }[],
    fuelTypes: [
      { label: 'Bensin', value: 'Bensin' },
      { label: 'Diesel', value: 'Diesel' },
      { label: 'Listrik', value: 'Listrik' },
      { label: 'Hybrid', value: 'Hybrid' }
    ] as { label: string; value: string }[],
  }),
  actions: {
    async fetchLocations() {
      
      this.loading = true;
      try {
        const response = await axios.get<LocationList>(`${baseListUrl}/locations`);
        this.locations = response.data;
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Unknown error';
        toast.error(`Error memuat lokasi: ${this.error}`);
      } finally {
        this.loading = false;
      }
    },

    
    async fetchAddOns() {
      this.loading = true;
      try {
        const response = await axios.get<AddOnList>(`${baseListUrl}/add-ons`);
        this.addOns = response.data;
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Unknown error';
        toast.error(`Error memuat add-ons: ${this.error}`);
      } finally {
        this.loading = false;
      }
    },

    
    async fetchRentalVendors() {
      this.loading = true;
      try {
        const response = await axios.get<RentalVendorList>(`${baseListUrl}/rental-vendors`);
        this.rentalVendors = response.data;
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Unknown error';
        toast.error(`Error memuat vendor: ${this.error}`);
      } finally {
        this.loading = false;
      }
    },

    
    async fetchAllLists() {
      this.loading = true;
      await Promise.all([
        this.fetchLocations(),
        this.fetchAddOns(),
        this.fetchRentalVendors(),
      ]);
      this.loading = false;
    },
  },
});