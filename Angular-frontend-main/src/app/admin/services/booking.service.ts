import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';


@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private apiUrl = `http://localhost:3000/api/bookings`;

  constructor(private http: HttpClient) {}

  createBooking(bookingData: any) {
    return this.http.post(this.apiUrl, bookingData);
  }

  getBooking(id: string) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  getUserBookings(userId: string) {
    return this.http.get(`${this.apiUrl}/user/${userId}`);
  }
}