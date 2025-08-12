// In your user.model.ts or a separate booking.model.ts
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