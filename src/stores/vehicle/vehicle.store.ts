import { defineStore } from 'pinia';
import axios from 'axios';
import { toast } from 'vue-sonner';
import type { CommonResponseInterface } from '../../interfaces/common.response.interface';
import type {
  Vehicle,
  VehicleCreateRequest,
  VehicleUpdateRequest,
  VehicleSearchRequest,
  AvailableVehicle,
} from '../../interfaces/vehicle.interface';

const baseVehicleUrl = import.meta.env.VITE_API_URL + '/vehicles';

export const useVehicleStore = defineStore('vehicle', {
  state: () => ({
    vehicles: [] as Vehicle[],
    availableVehicles: [] as AvailableVehicle[], 
    currentVehicle: null as Vehicle | null,     
    loading: false,
    error: null as string | null,
  }),
  actions: {
    
    async fetchVehicles(search?: string, filterByType?: string) {
      this.loading = true;
      this.error = null;
      try {
        const params = new URLSearchParams();
        if (search) params.append('search', search);
        if (filterByType) params.append('filterByType', filterByType);
        
        const url = params.toString() 
          ? `${baseVehicleUrl}?${params.toString()}` 
          : baseVehicleUrl;
          
        const response = await axios.get<CommonResponseInterface<Vehicle[]>>(url);
        this.vehicles = response.data.data;
        toast.success('Data kendaraan berhasil dimuat');
        return response.data.data;
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Unknown error';
        toast.error(`Error memuat kendaraan: ${this.error}`);
      } finally {
        this.loading = false;
      }
    },

    
    async getVehicleById(vehicleId: string) {
      this.loading = true;
      this.error = null;
      try {
        const response = await axios.get<CommonResponseInterface<Vehicle>>(`${baseVehicleUrl}/${vehicleId}`);
        this.currentVehicle = response.data.data;
        return response.data.data;
      } catch (error: any) {
        this.error = error instanceof Error ? error.message : 'Unknown error';
        if (error.response?.status === 404) {
          toast.warning('Kendaraan tidak ditemukan');
        } else {
          toast.error(`Error memuat detail kendaraan: ${this.error}`);
        }
        return null;
      } finally {
        this.loading = false;
      }
    },

    
    async createVehicle(vehicleData: VehicleCreateRequest) {
      this.loading = true;
      this.error = null;
      try {
        const response = await axios.post<CommonResponseInterface<Vehicle>>(`${baseVehicleUrl}/create`, vehicleData);
        await this.fetchVehicles();
        toast.success('Kendaraan baru berhasil dibuat');
        return response.data.data;
      } catch (error: any) {
        this.error = error.response?.data?.message || (error instanceof Error ? error.message : 'Unknown error');
        toast.error(this.error ?? 'Unknown error');
        return null;
      } finally {
        this.loading = false;
      }
    },

    
    async updateVehicle(vehicleId: string, vehicleData: VehicleUpdateRequest) {
      this.loading = true;
      this.error = null;
      try {
        const response = await axios.put<CommonResponseInterface<Vehicle>>(
          `${baseVehicleUrl}/${vehicleId}/update`,
          vehicleData
        );
        await this.fetchVehicles(); 
        toast.success('Kendaraan berhasil diperbarui');
        return response.data.data;
      } catch (error: any) {
        this.error = error instanceof Error ? error.message : 'Unknown error';
        toast.error(error.response?.data?.message || this.error);
      } finally {
        this.loading = false;
      }
    },
    
    
    async deleteVehicle(vehicleId: string) {
      this.loading = true;
      this.error = null;
      try {
        await axios.delete<CommonResponseInterface<null>>(`${baseVehicleUrl}/${vehicleId}/delete`);
        await this.fetchVehicles(); 
        toast.success('Kendaraan berhasil dihapus');
        return true;
      } catch (error: any) {
        this.error = error instanceof Error ? error.message : 'Unknown error';
        toast.error(`${error.response?.data?.message || this.error}`);
        return false;
      } finally {
        this.loading = false;
      }
    },

    
    async searchVehicles(searchParams: VehicleSearchRequest, excludeBookingId?: string) {
      this.loading = true;
      this.error = null;
      this.availableVehicles = []; 
      try {
        const url = excludeBookingId
          ? `${baseVehicleUrl}/search?excludeBookingId=${excludeBookingId}`
          : `${baseVehicleUrl}/search`;

        const response = await axios.post<CommonResponseInterface<AvailableVehicle[]>>(
          url,
          searchParams
        );
        this.availableVehicles = response.data.data;
        if (this.availableVehicles.length === 0) {
          toast.warning('Tidak ada kendaraan yang tersedia');
        } else {
          toast.success(`${this.availableVehicles.length} kendaraan ditemukan`);
        }
        return response.data.data;
      } catch (error: any) {
        this.error = error instanceof Error ? error.message : 'Unknown error';
        toast.error(`${error.response?.data?.message || this.error}`);
      } finally {
        this.loading = false;
      }
    },

    clearSearchResults() {
      this.availableVehicles = [];
    },
  },
});