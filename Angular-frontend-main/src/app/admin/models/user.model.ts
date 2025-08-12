// import { Booking } from './booking.model';

export interface EmergencyContact {
  name: string;
  relation: string;
  phone: string;
} 

export interface TimeSlot {
  start: string;
  end: string;
}

export interface Booking {
  bookingId: number;
  passengerId: number;
  scheduleId: number;
  seatNumber: string;
  fare: number;
  status: 'completed' | 'upcoming' | 'cancelled';
  bookingDate: string;
  rating?: number;  // Make rating optional
  feedback?: String 
  route: { 
    from: string; 
    to: string 
  };
  departureDate: string;
}

export interface Schedule {
  scheduleId: number;
  route: { from: string; to: string };
  bus: { type: string; registrationNumber: string };
  departureDate: string;
  departureTime: string;
  status: string;
}

export interface User {
  _id?: string;
  driverId?: number;
  passengerId?: number;
  name: string;
  email: string;
  phone: string;
  gender: string;
  address?: string;
  registeredDate?: Date;
  isBlocked?: boolean;
  emergencyContact: EmergencyContact;
  
  // Driver-specific properties
  age?: number;
  licenseNumber?: string;
  experience?: number;
  status?: 'active' | 'on-leave';
  weekdayTimings?: TimeSlot[];
  weekendTimings?: TimeSlot[];
  schedules?: Schedule[];
  rating?: number; 
  
  // Passenger-specific properties
  bookings?: Booking[];
}