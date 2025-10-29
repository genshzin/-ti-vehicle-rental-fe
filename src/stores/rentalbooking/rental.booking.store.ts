import { defineStore } from 'pinia';
import axios from 'axios';
import { toast } from 'vue-sonner';
import type { CommonResponseInterface } from '../../interfaces/common.response.interface';
import type {
  Booking,
  BookingCreateRequest,
  BookingUpdateRequest,
  BookingAddOnsUpdateRequest,
  BookingStatusUpdateRequest,
  BookingChartItem,
} from '../../interfaces/rental.booking.interface';

const baseBookingUrl = import.meta.env.VITE_API_URL + '/bookings';

export const useBookingStore = defineStore('booking', {
  state: () => ({
    bookings: [] as Booking[],
    currentBooking: null as Booking | null,
    chartData: [] as BookingChartItem[],
    loading: false,
    error: null as string | null,
  }),
  actions: {
    async fetchBookings(search?: string) {
      this.loading = true;
      this.error = null;
      try {
        const response = await axios.get<CommonResponseInterface<Booking[]>>(baseBookingUrl, {
          params: search ? { search } : {},
        });
        this.bookings = response.data.data;
        toast.success('Data booking berhasil dimuat');
        return response.data.data;
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Unknown error';
        toast.error(`Error memuat booking: ${this.error}`);
      } finally {
        this.loading = false;
      }
    },

    
    async getBookingById(bookingId: string) {
      this.loading = true;
      this.error = null;
      try {
        const response = await axios.get<CommonResponseInterface<Booking>>(`${baseBookingUrl}/${bookingId}`);
        this.currentBooking = response.data.data;
        return response.data.data;
      } catch (error: any) {
        this.error = error instanceof Error ? error.message : 'Unknown error';
        toast.error(`Error memuat detail booking: ${error.response?.data?.message || this.error}`);
        return null;
      } finally {
        this.loading = false;
      }
    },

    
    async createBooking(bookingData: BookingCreateRequest) {
      this.loading = true;
      this.error = null;
      try {
        const response = await axios.post<CommonResponseInterface<Booking>>(`${baseBookingUrl}/create`, bookingData);
        await this.fetchBookings(); 
        toast.success('Booking baru berhasil dibuat');
        return response.data.data;
      } catch (error: any) {
        this.error = error instanceof Error ? error.message : 'Unknown error';
        toast.error(`Error membuat booking: ${error.response?.data?.message || this.error}`);
        return null;
      } finally {
        this.loading = false;
      }
    },

    
    async updateBooking(bookingId: string, bookingData: BookingUpdateRequest) {
      this.loading = true;
      this.error = null;
      try {
        const response = await axios.put<CommonResponseInterface<Booking>>(
          `${baseBookingUrl}/${bookingId}/update`,
          bookingData
        );
        await this.fetchBookings(); 
        this.currentBooking = response.data.data; 
        toast.success('Booking berhasil diperbarui');
        return response.data.data;
      } catch (error: any) {
        this.error = error instanceof Error ? error.message : 'Unknown error';
        toast.error(`Error memperbarui booking: ${error.response?.data?.message || this.error}`);
      } finally {
        this.loading = false;
      }
    },

    
    async updateBookingAddOns(addOnsData: BookingAddOnsUpdateRequest) {
      this.loading = true;
      this.error = null;
      try {
        const response = await axios.put<CommonResponseInterface<Booking>>(
          `${baseBookingUrl}/update-addons`,
          addOnsData
        );
        this.currentBooking = response.data.data; 
        await this.fetchBookings(); 
        toast.success('Add-ons berhasil diperbarui');
        return response.data.data;
      } catch (error: any) {
        this.error = error instanceof Error ? error.message : 'Unknown error';
        toast.error(`Error memperbarui add-ons: ${error.response?.data?.message || this.error}`);
      } finally {
        this.loading = false;
      }
    },

    
    async updateBookingStatus(statusData: BookingStatusUpdateRequest) {
      this.loading = true;
      this.error = null;
      try {
        
        const response = await axios.put<CommonResponseInterface<Booking>>(
          `${baseBookingUrl}/update-status`,
          statusData
        );
        await this.fetchBookings(); 
        toast.success(`Status booking diubah ke: ${statusData.newStatus}`);
        return response.data.data;
      } catch (error: any) {
        this.error = error instanceof Error ? error.message : 'Unknown error';
        toast.error(`Error memperbarui status: ${error.response?.data?.message || this.error}`);
      } finally {
        this.loading = false;
      }
    },

    
    async deleteBooking(bookingId: string) {
      this.loading = true;
      this.error = null;
      try {
        await axios.delete<CommonResponseInterface<null>>(`${baseBookingUrl}/${bookingId}/delete`);
        await this.fetchBookings(); 
        toast.success('Booking berhasil dibatalkan');
        return true;
      } catch (error: any) {
        this.error = error instanceof Error ? error.message : 'Unknown error';
        toast.error(`Error membatalkan booking: ${error.response?.data?.message || this.error}`);
        return false;
      } finally {
        this.loading = false;
      }
    },
    
    
    async fetchChartData(period: 'monthly' | 'yearly', year: number) {
      this.loading = true;
      this.error = null;
      try {
        
        const response = await axios.get<BookingChartItem[]>(`${baseBookingUrl}/chart`, {
          params: { period, year },
        });
        this.chartData = response.data;
        return response.data;
      } catch (error: any) {
        this.error = error instanceof Error ? error.message : 'Unknown error';
        toast.error(`Error memuat data chart: ${error.response?.data?.message || this.error}`);
      } finally {
        this.loading = false;
      }
    },
  },
});