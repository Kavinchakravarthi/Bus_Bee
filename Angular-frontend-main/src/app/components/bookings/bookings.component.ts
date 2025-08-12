import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';

interface Booking {
  _id: string;
  bookingId: string;
  status: string;
  operator: string;
  busType: string;
  passenger: {
    name: string;
    email: string;
    phone: string;
  };
  from: string;
  to: string;
  date: string;
  departureTime: string;
  arrivalTime: string;
  boardingPoint: {
    location: string;
    time: string;
  };
  droppingPoint: {
    location: string;
    time: string;
  };
  seats: {
    number: string;
    type: string;
  }[];
  passengerDetails: {
    name: string;
    age: number;
    gender: string;
  }[];
  fare: number;
  fareDetails: {
    baseFare: number;
    taxes: number;
    discount: number;
    total: number;
  };
  rating?: number;
  feedback?: string;
}

@Component({
  selector: 'app-bookings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './bookings.component.html',
  styleUrls: ['./bookings.component.css'],
  providers: [DatePipe]
})
export class BookingsComponent implements OnInit {
  activeTab: 'upcoming' | 'completed' | 'cancelled' = 'upcoming';
  showCancelModal = false;
  selectedBooking: Booking | null = null;
  isLoading = true;

  bookings: {
    upcoming: Booking[];
    completed: Booking[];
    cancelled: Booking[];
  } = {
    upcoming: [],
    completed: [],
    cancelled: []
  };

  constructor(
    private http: HttpClient,
    private datePipe: DatePipe,
    private router: Router
  ) {}

  isLoggedIn = false;
  userEmail = '';
  userRole = '';

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {
    const email = sessionStorage.getItem('email');
    if (!email) {
      this.isLoggedIn = false;
      return;
    }

    this.isLoading = true;
    this.http.get<any[]>(`http://localhost:3000/api/bookings/passenger/${email}`)
      .subscribe({
        next: (response) => {
          this.processBookings(response);
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Error loading bookings:', err);
          this.isLoading = false;
          
          if (err.status === 404) {
            // Initialize empty bookings if none found
            this.bookings = { upcoming: [], completed: [], cancelled: [] };
          } else {
            alert('Failed to load bookings. Please try again later.');
          }
        }
      });
  }

  processBookings(apiBookings: any[]): void {
    this.bookings = {
      upcoming: [],
      completed: [],
      cancelled: []
    };

    apiBookings.forEach(booking => {
      const formattedBooking: Booking = {
        _id: booking._id,
        bookingId: booking.bookingId,
        status: booking.status,
        operator: booking.operator,
        busType: booking.busType,
        passenger: {
          name: booking.passenger?.name || '',
          email: booking.passenger?.email || '',
          phone: booking.passenger?.phone || ''
        },
        from: booking.from,
        to: booking.to,
        date: booking.date || this.formatApiDate(booking.departureDate),
        departureTime: booking.departureTime,
        arrivalTime: booking.arrivalTime,
        boardingPoint: {
          location: booking.boardingPoint?.location || '',
          time: booking.boardingPoint?.time || ''
        },
        droppingPoint: {
          location: booking.droppingPoint?.location || '',
          time: booking.droppingPoint?.time || ''
        },
        seats: booking.seats.map((seat: any) => ({
          number: seat.number,
          type: seat.type
        })),
        passengerDetails: booking.passengerDetails?.map((p: any) => ({
          name: p.name,
          age: p.age,
          gender: p.gender
        })) || [],
        fare: booking.fare,
        fareDetails: {
          baseFare: booking.fareDetails?.baseFare || 0,
          taxes: booking.fareDetails?.taxes || 0,
          discount: booking.fareDetails?.discount || 0,
          total: booking.fareDetails?.total || booking.fare || 0
        },
        rating: booking.rating,
        feedback: booking.feedback
      };

      switch(booking.status.toLowerCase()) {
        case 'pending payment':
        case 'pending':
          this.bookings.upcoming.push(formattedBooking);
          break;
        case 'confirmed':
          this.bookings.upcoming.push(formattedBooking);
          break;
        case 'completed':
          this.bookings.completed.push(formattedBooking);
          break;
        case 'cancelled':
          this.bookings.cancelled.push(formattedBooking);
          break;
        default:
          this.bookings.completed.push(formattedBooking);
      }
    });
  }

  formatApiDate(dateString: string): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    return this.datePipe.transform(date, 'MMM d, y') || '';
  }

  formatDate(dateString: string): string {
    return this.datePipe.transform(dateString, 'MMM d, y') || '';
  }

  formatTime(timeString: string): string {
    if (!timeString) return '';
    return timeString.substring(0, 5); // Extract HH:MM from HH:MM:SS
  }

  getSeatNumbers(seats: any[]): string {
    return seats.map(seat => seat.number).join(', ');
  }

  cancelBooking(): void {
    if (this.selectedBooking) {
      this.http.put(`http://localhost:3000/api/bookings/${this.selectedBooking.bookingId}/cancel`, {})
        .subscribe({
          next: () => {
            this.loadBookings(); // Refresh bookings after cancellation
            this.showCancelModal = false;
            alert('Booking cancelled successfully');
          },
          error: (err) => {
            console.error('Error cancelling booking:', err);
            alert('Failed to cancel booking. Please try again.');
          }
        });
    }
  }

  rateJourney(booking: Booking): void {
    this.router.navigate(['/rate-journey'], { 
      state: { 
        bookingId: booking._id,
        currentRating: booking.rating,
        currentFeedback: booking.feedback
      } 
    });
  }

  downloadTicket(booking: Booking): void {
    // Implement ticket download logic
    console.log('Downloading ticket for booking:', booking.bookingId);
    // You can implement actual download logic here
    alert(`Ticket for booking ${booking.bookingId} would be downloaded`);
  }

  getAmenities(busType: string): string[] {
    // Return amenities based on bus type
    if (busType.toLowerCase().includes('non-ac')) {
      return ['NON-AC', 'Charging Point', 'Water Bottle'];
    }
    return ['AC', 'Water Bottle'];
  }
}