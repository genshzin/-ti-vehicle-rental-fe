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

export interface BookingAddOnsUpdateRequest {
  bookingId: string;
  addOns: string[];
}


export interface BookingStatusUpdateRequest {
  bookingId: string;
  newStatus: string; 
}

export interface BookingChartItem {
  label: string;     
  totalBookings: number; 
}