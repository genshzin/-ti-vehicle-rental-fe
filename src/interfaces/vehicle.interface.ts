/**
 * Data utama untuk satu Kendaraan (Vehicle).
 */
export interface Vehicle {
  id: string;
  rentalVendorId: number;
  rentalVendorName: string;
  type: string;
  brand: string;
  model: string;
  productionYear: number;
  location: string;
  licencePlate: string;
  capacity: number;
  transmission: string;
  fuelType: string;
  price: number;
  status: string;
}

/**
 * Payload (body) untuk POST /vehicles/create
 */
export interface VehicleCreateRequest {
  rentalVendorName: string;
  type: string;
  brand: string;
  model: string;
  productionYear: number;
  location: string;
  licencePlate: string;
  capacity: number;
  transmission: string;
  fuelType: string;
  price: number;
}

/**
 * Payload (body) untuk PUT /vehicles/{id}/update
 */
export interface VehicleUpdateRequest {
  type: string;
  brand: string;
  rentalVendorName: string;
  model: string;
  productionYear: number;
  location: string;
  licencePlate: string;
  capacity: number;
  transmission: string;
  fuelType: string;
  price: number;
  status: string;
}

/**
 * Payload (body) untuk POST /vehicles/search
 */
export interface VehicleSearchRequest {
  pickUpLocation: string;
  dropOffLocation: string;
  pickUpTime: string;
  dropOffTime: string;
  capacityNeeded: number;
  transmissionNeeded: string;
  includeDriver: boolean;
}

/**
 * Tipe data untuk item di dalam array 'data'
 * dari response POST /vehicles/search
 */
export interface AvailableVehicle {
  id: string;
  type: string;
  brand: string;
  model: string;
  rentalVendorName: string;
  totalPrice: number;
}