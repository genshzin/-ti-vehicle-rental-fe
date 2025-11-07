/**
 * Tipe data untuk response dari GET /list/locations
 */
export type LocationList = string[];

/**
 * Tipe data untuk response dari GET /list/add-ons
 */
export type AddOnList = { name: string; price: number }[];

/**
 * Tipe data untuk response dari GET /list/rental-vendors
 */
export type RentalVendorList = { name: string; listOfLocations: string[] }[];