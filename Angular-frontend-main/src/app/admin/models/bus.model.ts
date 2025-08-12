// bus.model.ts
export interface Amenity {
  id: number;
  name: string;
}

export interface MaintenanceRecord {
  date: string;
  type: string;
  mileage: number;
  cost: number;
  technician: string;
  description: string;
}
 
export interface Bus {
  id: number;
  registrationNumber: string;
  type: string;
  capacity: number;
  berthStructure?: string;
  amenities: Amenity[];
  status?: string;
  lastServiceDate?: string;
  nextServiceDate?: string;
  maintenanceHistory?: MaintenanceRecord[];
}


export interface PickupDropPoint {
  location: string;
  time: string;
}

export interface ViaStop {
  location: string;
  duration: string;
}

export interface Schedule {
  scheduleId: number;
  busId: number;
  from: string;
  to: string;
  distance: number;
  departureDate: string;
  departureTime: string;
  arrivalDate: string;
  arrivalTime: string; 
  availableSeats: number;
  pickupPoints: PickupDropPoint[];
  dropPoints: PickupDropPoint[];
  viaStops: ViaStop[];
  driverId: number;
  fare?: number;
  routeId?: number; // Optional, if the schedule is associated with a specific route
  status?: 'scheduled' | 'departed' | 'arrived' | 'cancelled' | 'completed';
  baseFare?: number; // Optional, if the fare is calculated based on distance or other factors
}

export interface Route {
  id: string | number;
  // other route properties...
}