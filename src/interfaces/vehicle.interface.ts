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


export interface VehicleSearchRequest {
  pickUpLocation: string;
  dropOffLocation: string;
  pickUpTime: string;
  dropOffTime: string;
  capacityNeeded: number;
  transmissionNeeded: string;
  includeDriver: boolean;
}


export interface AvailableVehicle {
  id: string;
  type: string;
  brand: string;
  model: string;
  rentalVendorName: string;
  totalPrice: number;
}