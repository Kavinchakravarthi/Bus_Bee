import { Injectable } from '@angular/core';
import { User } from '../models/user.model';
import { Bus, Schedule, Amenity, PickupDropPoint, ViaStop, MaintenanceRecord } from '../models/bus.model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';


@Injectable({
  providedIn: 'root' 
})
export class DataService {
  
  private readonly AMENITIES_KEY = 'bus_amenities';
  private readonly ROUTES_KEY = 'bus_routes';
  private schedulesBaseUrl = 'http://localhost:3000/api/schedules';
   private readonly bookingsBASE_URL = 'http://localhost:3000/api/bookings';

  constructor(private http: HttpClient) {
    this.initializeData();
  }

  private initializeData(): void {
    


    

    // Initialize amenities (15 records)
    if (!localStorage.getItem(this.AMENITIES_KEY)) {
      const initialAmenities: Amenity[] = [
        { id: 1, name: 'AC' },
        { id: 2, name: 'WiFi' },
        { id: 3, name: 'TV' },
        { id: 4, name: 'Charging Ports' },
        { id: 5, name: 'Water Bottle' },
        { id: 6, name: 'Blanket' },
        { id: 7, name: 'Pillow' },
        { id: 8, name: 'Snacks' },
        { id: 9, name: 'Reading Light' },
        { id: 10, name: 'Premium' },
        { id: 11, name: 'Compact' },
        { id: 12, name: 'Toilet' },
        { id: 13, name: 'Double Decker' },
        { id: 14, name: 'Massage Seats' },
        { id: 15, name: 'Entertainment System' }
      ];
      localStorage.setItem(this.AMENITIES_KEY, JSON.stringify(initialAmenities));
    }

  
  }

  // Passenger methods
  getPassengers(): Observable<User[]> {
    return this.http.get<User[]>('http://localhost:3000/api/users/passengers');
  }

  

  toggleBlockPassenger(passenger: User): Observable<User> {
    return this.http.put<User>(`http://localhost:3000/api/users/passengers/${passenger.passengerId}/toggle-block`, {
      isBlocked: passenger.isBlocked,
    },{
    headers: { 'Content-Type': 'application/json' }
  });
  }


  

  // Driver methods
 getDrivers(): Observable<User[]> {
    return this.http.get<User[]>('http://localhost:3000/api/users/drivers');
  }

 addDriver(driver: User): Observable<User> {
  return this.http.post<User>('http://localhost:3000/api/users/drivers', driver, {
    headers: { 'Content-Type': 'application/json' }
  });
}


 updateDriver(driver: User): Observable<User> {
  return this.http.put<User>(`http://localhost:3000/api/users/drivers/${driver.driverId}`, driver);
}


deleteDriver(driverId: number): Observable<void> {
  return this.http.delete<void>(`http://localhost:3000/api/users/drivers/${driverId}`);
}


 
  getRoutes(): any[] {
  const routes = localStorage.getItem(this.ROUTES_KEY);
  return routes ? JSON.parse(routes) : [];
}

  // Schedule methods
  getSchedules(): Observable<Schedule[]> {
    return this.http.get<Schedule[]>(this.schedulesBaseUrl);
  }

  getScheduleById(id: string): Observable<Schedule> {
    return this.http.get<Schedule>(`${this.schedulesBaseUrl}/${id}`);
  }

  addSchedule(schedule: Schedule): Observable<Schedule> {
    return this.http.post<Schedule>(this.schedulesBaseUrl, schedule, {
    headers: { 'Content-Type': 'application/json' }
  });
  }

  updateSchedule(schedule: Schedule): Observable<Schedule> {
    return this.http.put<Schedule>(`${this.schedulesBaseUrl}/${schedule.scheduleId}`, schedule, {
      headers: { 'Content-Type': 'application/json' }
    } );
  }

  deleteSchedule(scheduleId: number): Observable<any> {
    return this.http.delete(`${this.schedulesBaseUrl}/${scheduleId}`);
  }

  // Amenity methods
  getAmenities(): Amenity[] {
    const amenities = localStorage.getItem(this.AMENITIES_KEY);
    return amenities ? JSON.parse(amenities) : [];
  }

  // Booking methods
  // Get all bookings
  getBookings(): Observable<any[]> {
    return this.http.get<any[]>(this.bookingsBASE_URL);
  }

  // Get bookings by passenger ID
  getBookingsById(Id: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.bookingsBASE_URL}/passenger/${Id}`);
  }

  // Add a new booking
  addBooking(booking: any): Observable<any> {
    return this.http.post<any>(this.bookingsBASE_URL, booking, {
      headers: { 'Content-Type': 'application/json' }
    } );
  }

  // Update a booking (status, feedback, rating)
  updateBooking(bookingId: string, updates: any): Observable<any> {
    return this.http.put<any>(`${this.bookingsBASE_URL}/${bookingId}`, updates);
  }

  // Cancel a booking
  cancelBooking(bookingId: string): Observable<any> {
    return this.http.patch<any>(`${this.bookingsBASE_URL}/${bookingId}/cancel`, {});
  }

  // Delete a booking
  deleteBooking(bookingId: string): Observable<any> {
    return this.http.delete<any>(`${this.bookingsBASE_URL}/${bookingId}`);
  }

  // Get booking by ID (optional)
  getBookingById(bookingId: string): Observable<any> {
    return this.http.get<any>(`${this.bookingsBASE_URL}/${bookingId}`);
  }
  // Helper method
  private generateId(items: {id: number}[]): number {
    return items.length > 0 ? Math.max(...items.map(item => item.id)) + 1 : 1;
  }



  // Get schedules assigned to a driver
  // getDriverSchedules(driverId: number): Schedule[] {
  //   return this.getSchedules().filter(s => s.driverId === driverId);
  // }
  
}