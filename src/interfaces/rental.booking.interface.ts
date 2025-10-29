
/**
 * Mewakili data utama satu Booking.
 * Digunakan di:
 * - GET /bookings
 * - GET /bookings/{id}
 * - Response dari POST /bookings/create
 * - Response dari PUT /bookings/{id}/update
 * - Response dari PUT /bookings/update-addons
 */
export interface Booking {
  id: string;              
  vehicleId: string;
  pickUpTime: string;
  dropOffTime: string;
  pickUpLocation: string;
  dropOffLocation: string;
  status: string;           
  totalPrice: number;
  addOnNames: string[];
  includeDriver: boolean;
  transmissionNeeded: string;
  capacityNeeded: number;
}

/**
 * Payload (body) untuk membuat booking baru.
 * Digunakan di:
 * - POST /bookings/create
 */
export interface BookingCreateRequest {
  vehicleId: string;
  pickUpLocation: string;
  dropOffLocation: string;
  pickUpTime: string;
  dropOffTime: string;
  includeDriver: boolean;
  addOns: string[];
  capacityNeeded: number;
  transmissionNeeded: string;
  baseTotalPrice: number;
}

/**
 * Payload (body) untuk memperbarui booking.
 * Digunakan di:
 * - PUT /bookings/{id}/update
 */
export interface BookingUpdateRequest {
  vehicleId: string;
  pickUpLocation: string;
  dropOffLocation: string;
  pickUpTime: string;
  dropOffTime: string;
  includeDriver: boolean;
  capacityNeeded: number;
  transmissionNeeded: string;
  baseTotalPrice: number; 
}

/**
 * Payload (body) untuk memperbarui add-ons booking.
 * Digunakan di:
 * - PUT /bookings/update-addons
 */
export interface BookingAddOnsUpdateRequest {
  bookingId: string;
  addOns: string[];
}

/**
 * Payload (body) untuk memperbarui status booking.
 * Digunakan di:
 * - PUT /bookings/update-status
 */
export interface BookingStatusUpdateRequest {
  bookingId: string;
  newStatus: string; 
}

/**
 * Tipe data untuk satu item dalam response chart.
 * Digunakan di:
 * - GET /bookings/chart
 */
export interface BookingChartItem {
  label: string;     
  totalBookings: number; 
}