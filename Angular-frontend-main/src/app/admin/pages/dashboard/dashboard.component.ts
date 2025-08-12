import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Booking {
  bookingId: string;
  passenger: {
    name: string;
  };
  busType: string;
  from: string;
  to: string;
  date: string;
  fare: number;
  status: string;
  departureTime: string;
  arrivalTime: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Stats Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <!-- Total Bookings Card -->
      <div class="bg-white rounded-lg shadow-md p-6 stat-card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-500">Total Bookings</p>
            <h3 class="text-2xl font-bold mt-1 text-gray-800">{{ totalBookings }}</h3>
          </div>
          <div class="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-blue-100" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 4H5a2 2 0 0 0-2 2v3.17a3 3 0 0 1 0 5.66V18a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3.17a3 3 0 0 1 0-5.66V6a2 2 0 0 0-2-2z" 
                    transform="translate(0 -1)"/>
            </svg>
          </div>
        </div>
      </div>
      
      <!-- Total Revenue Card -->
      <div class="bg-white rounded-lg shadow-md p-6 stat-card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-500">Total Revenue</p>
            <h3 class="text-2xl font-bold mt-1 text-gray-800">₹{{ totalRevenue }}</h3>
          </div>
          <div class="h-10 w-10 rounded-full bg-green-600 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-green-100" viewBox="0 0 24 24" fill="currentColor">
              <path d="M13.66 7C13.1 5.82 11.9 5 10.5 5H6V3h12v2h-3.26c.48.58.84 1.26 1.05 2H18v2h-2.02c-.25 2.8-2.61 5-5.48 5h-.73l6.73 7h-2.77L7 14v-2h3.5c1.76 0 3.22-1.3 3.46-3H6V7h7.66z"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- Upcoming Bookings Card -->
      <div class="bg-white rounded-lg shadow-md p-6 stat-card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-500">Upcoming Bookings</p>
            <h3 class="text-2xl font-bold mt-1 text-gray-800">{{ upcomingBookings }}</h3>
          </div>
          <div class="h-10 w-10 rounded-full bg-yellow-500 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-yellow-100" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd" />
            </svg>
          </div>
        </div>
      </div>
      
      <!-- Cancelled Tickets Card -->
      <div class="bg-white rounded-lg shadow-md p-6 stat-card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-500">Completed Bookings</p>
            <h3 class="text-2xl font-bold mt-1 text-gray-800">{{ completedBookings }}</h3>
          </div>
          <div class="h-10 w-10 rounded-full bg-purple-600 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-purple-100" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Bookings Section -->
    <div class="mb-4 flex items-center">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-red-500 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd" />
      </svg>
      <h2 class="text-xl font-semibold text-gray-700">Recent Bookings</h2>
    </div>

    <!-- Bookings Table -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Booking ID</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Passenger</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Bus Type</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Route</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Travel Date</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Amount</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr *ngFor="let booking of bookings">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-500">{{ booking.bookingId }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ booking.passenger.name }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ booking.busType }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ booking.from }} to {{ booking.to }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ booking.date }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">₹{{ booking.fare }}</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span [class]="getStatusClass(booking.status)" class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full">
                  {{ booking.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: []
})
export class DashboardComponent implements OnInit {
  bookings: Booking[] = [];
  totalBookings: number = 0;
  totalRevenue: number = 0;
  upcomingBookings: number = 0;
  completedBookings: number = 0;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getBookings().subscribe(bookings => {
      this.bookings = bookings;
      this.calculateStats();
    });
  }

  getBookings(): Observable<Booking[]> {
    return this.http.get<any[]>('http://localhost:3000/api/bookings').pipe(
      map(response => response.map(booking => ({
        bookingId: booking.bookingId,
        passenger: { name: booking.passenger.name },
        busType: booking.busType,
        from: booking.from,
        to: booking.to,
        date: booking.date,
        fare: booking.fare,
        status: booking.status,
        departureTime: booking.departureTime,
        arrivalTime: booking.arrivalTime
      })))
    );
  }

  calculateStats(): void {
    this.totalBookings = this.bookings.length;
    this.totalRevenue = this.bookings.reduce((sum, booking) => sum + booking.fare, 0);
    this.upcomingBookings = this.bookings.filter(b => b.status === 'Pending Payment').length;
    this.completedBookings = this.bookings.filter(b => b.status !== 'Pending Payment').length;
  }

  getStatusClass(status: string): string {
    switch(status) {
      case 'Pending Payment':
        return 'bg-yellow-100 text-yellow-800';
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  }
}