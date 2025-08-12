import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../admin/services/data.service';

@Component({
  selector: 'app-seat-selection',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: `seat-selection.component.html`,
  styles: [`
    .stepper-fixed {
      position: fixed;
      top: 4rem;
      left: 0;
      width: 100%;
      box-shadow: 0 2px 8px rgba(0,0,0,0.03);
    }
    
    .stepper-spacer {
      height: 4.5rem; /* Adjust based on your stepper height */
    }
    
    /* Seat styles */
   
    
    /* Responsive adjustments */
    @media (max-width: 768px) {
      .stepper-fixed {
        padding: 0.5rem 0;
      }
      
      .stepper-spacer {
        height: 4rem;
      }
    }
  `]
})
export class SeatSelectionComponent implements OnInit {
  currentStep = 1;
  steps = ['Seat Selection', 'Boarding Points', 'Passenger Details'];
  currentGender: 'male' | 'female' = 'male';

  scheduleId: string = '';
  schedule: any;
  bus: any = {
    name: '',
    rating: 0,
    reviews: 0,
    price: 0
  };
  route: any = {
    baseFare: 0
  };
  driver: any;

  lowerBerthMap = [
    [1, null, 2],
    [3, 4, 5],
    [6, 7, 8],
    [9, 10, 11],
    [12, 13, 14]
  ];
  upperBerthMap = [
    [15, null, 16],
    [17, 18, 19],
    [20, 21, 22],
    [23, 24, 25],
    [26, 27, 28]
  ];

  seats: any[] = [];
  selectedSeats: any[] = [];
  totalPrice = 0;
  restrictionMessage = '';

  boardingPoints = [
    {  location: 'Central Bus Station', time: '10:00 PM' },
    {  location: 'Railway Station', time: '10:15 PM' },
    {  location: 'Airport Road', time: '10:30 PM'}
  ];

  droppingPoints = [
    {  location: 'Downtown Terminal', time: '6:00 AM' },
    {  location: 'City Center', time: '6:15 AM' },
    {  location: 'Suburb Circle', time: '6:30 AM' }
  ];

  selectedBoardingPoint: string | null = null;
  selectedDroppingPoint: string | null = null;

  passengerDetails: any[] = [];
 contactDetails = {
  email: '',
  emergencyContact: {
    name: '',
    relation: '',
    phone: ''
  }
};

  // Alert popup properties
  showValidationError = false;
  validationMessage = '';

  constructor(
    private routeParam: ActivatedRoute,
    private dataService: DataService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.routeParam.queryParams.subscribe(params => {
      this.scheduleId = params['scheduleId'];
      if (this.scheduleId) {
        this.fetchSchedule();
      }
      else{
         // Initialize with dummy data for testing
        this.initializeWithDummyData();
      }
    });
    
    // Initialize with default values to prevent errors
    // this.bus = {
    //   name: 'Loading...',
    //   rating: 0,
    //   reviews: 0,
    //   price: 0
    // };
    
    // this.route = {
    //   baseFare: 0
    // };
  }

   initializeWithDummyData() {
    // Temporary dummy data for testing
    this.bus = {
      name: 'Test Bus',
      rating: 4,
      reviews: 120,
      price: 500
    };
    
    this.route = {
      baseFare: 500
    };

   
     const bookedSeats = this.schedule.bookedSeats || [2, 5, 10, 15, 20, 25];
    this.initializeSeats(bookedSeats);
  }


  fetchSchedule(): void {
    this.dataService.getScheduleById(this.scheduleId).subscribe({
      next: (schedule: any) => {
        this.schedule = schedule;
        this.bus = schedule.bus || this.bus;
        this.route = schedule.route || this.route;
        this.driver = schedule.driver;
         this.boardingPoints = schedule.route.pickupPoints;
         this.droppingPoints = schedule.route.dropPoints ;
        this.initializeSeats(schedule.bookedSeats || []);
      },
      error: (err) => {
        console.error('Error fetching schedule:', err);
      }
    });
  }

   initializeSeats(bookedSeats: number[]) {
    this.seats = Array.from({ length: 28 }, (_, i) => {
      const seatNumber = i + 1;
      const isLadiesSeat = seatNumber % 4 === 0; // Every 4th seat is ladies seat
      const isBooked = bookedSeats.includes(seatNumber);
      const bookedGender = isBooked ? (Math.random() < 0.5 ? 'male' : 'female') : null;

      return {
        number: seatNumber,
        type: isLadiesSeat ? 'ladies' : 'normal',
        status: isBooked ? 'booked' : 'available',
        gender: bookedGender,
        adjacentSeats: this.getAdjacentSeats(seatNumber)
      };
    });
    
    console.log('Seats initialized:', this.seats); // Debug log
  }



  getAdjacentSeats(seatNumber: number): number[] {
    const adjacencyMap: {[key: number]: number[]} = {
      1: [2, 3], 2: [1, 3, 4], 3: [1, 2, 4, 5], 4: [2, 3, 5, 6],
      5: [3, 4, 6, 7], 6: [4, 5, 7, 8], 7: [5, 6, 8, 9], 8: [6, 7, 9, 10],
      9: [7, 8, 10, 11], 10: [8, 9, 11, 12], 11: [9, 10, 12, 13],
      12: [10, 11, 13, 14], 13: [11, 12, 14], 14: [12, 13],
      15: [16, 17], 16: [15, 17, 18], 17: [15, 16, 18, 19],
      18: [16, 17, 19, 20], 19: [17, 18, 20, 21], 20: [18, 19, 21, 22],
      21: [19, 20, 22, 23], 22: [20, 21, 23, 24], 23: [21, 22, 24, 25],
      24: [22, 23, 25, 26], 25: [23, 24, 26, 27], 26: [24, 25, 27, 28],
      27: [25, 26, 28], 28: [26, 27]
    };
    return adjacencyMap[seatNumber] || [];
  }

  getSeatTooltip(seat: any): string {
    if (!seat) return 'Seat information not available';
    
    if (seat.status === 'booked') {
      return `Seat ${seat.number} is already booked`;
    }
    if (!this.isSeatAvailable(seat)) {
      if (seat.type === 'ladies' && this.currentGender !== 'female') {
        return 'This seat is for female passengers only';
      }
      if (this.currentGender === 'male') {
        const adjacentFemale = seat.adjacentSeats
          .map((n: number) => this.seats.find(s => s?.number === n))
          .filter((s: any) => s?.gender === 'female');
        if (adjacentFemale.length > 0) {
          return `Cannot book seat ${seat.number} - adjacent to female seat(s): ${adjacentFemale.map((s: any) => s?.number).join(', ')}`;
        }
      }
      if (this.currentGender === 'female') {
        const adjacentMale = seat.adjacentSeats
          .map((n: number) => this.seats.find(s => s?.number === n))
          .filter((s: any) => s?.gender === 'male');
        if (adjacentMale.length > 0) {
          return `Cannot book seat ${seat.number} - adjacent to male seat(s): ${adjacentMale.map((s: any) => s?.number).join(', ')}`;
        }
      }
    }
    return `Seat ${seat.number} - ₹${this.route.baseFare}`;
  }

  isSeatAvailable(seat: any): boolean {
    if (!seat) return false;
    
    // Seat is already booked
    if (seat.status === 'booked') return false;
    
    // Ladies seat but current gender is male
    if (seat.type === 'ladies' && this.currentGender !== 'female') return false;
    
    // Check adjacent seats based on gender
    const adjacentSeats = seat.adjacentSeats
      .map((num: number) => this.seats.find(s => s?.number === num))
      .filter((s: any) => s?.gender);
    
    if (this.currentGender === 'male') {
      // Male can't sit next to female
      return !adjacentSeats.some((s: any) => s.gender === 'female');
    } else if (this.currentGender === 'female') {
      // Female can't sit next to male
      return !adjacentSeats.some((s: any) => s.gender === 'male');
    }
    
    return true;
  }

  
  getSeatClasses(seat: any) {
    if (!seat) return {};
    
    const isAvailable = this.isSeatAvailable(seat);
    return {
      'bg-gray-200 text-gray-400 cursor-not-allowed border-gray-300': seat.status === 'booked',
      'bg-green-100 text-green-800 border-2 border-green-400': seat.status === 'selected',
      'bg-white text-gray-800 border-2 border-gray-400 hover:bg-gray-50': seat.status === 'available' && isAvailable,
      'bg-pink-100 text-pink-800 border-2 border-pink-400': seat.type === 'ladies' && seat.status !== 'booked',
      'bg-red-100 text-red-800 border-2 border-red-400': seat.status === 'available' && !isAvailable,
      'bg-blue-100 border-blue-300': seat.status === 'booked' && seat.gender === 'male',
      'bg-pink-100 border-pink-300': seat.status === 'booked' && seat.gender === 'female'
    };
  }

  toggleSeatSelection(seat: any) {
    console.log('Attempting to select seat:', seat); // Debug log
    
    if (!seat || seat.status === 'booked' || !this.isSeatAvailable(seat)) {
      console.log('Seat not available for selection');
      return;
    }

    if (seat.status === 'available') {
      seat.status = 'selected';
      seat.gender = this.currentGender;
      this.selectedSeats.push(seat);
      console.log('Seat selected:', seat.number);
    } else if (seat.status === 'selected') {
      seat.status = 'available';
      seat.gender = null;
      this.selectedSeats = this.selectedSeats.filter(s => s.number !== seat.number);
      console.log('Seat deselected:', seat.number);
    }

    this.totalPrice = this.selectedSeats.length * (this.bus?.price || this.route?.baseFare || 0);
    console.log('Total price:', this.totalPrice);
    
    // Initialize passenger details
    this.passengerDetails = this.selectedSeats.map((seat, index) => ({
      name: '',
      age: index === 0 ? '' : undefined, // Only first passenger needs age
      gender: seat.gender || this.currentGender,
      mobile: index === 0 ? '' : undefined // Only first passenger needs mobile
    }));
  }

  setCurrentGender(gender: 'male' | 'female') {
    this.currentGender = gender;
  }

  nextStep() {
    if (this.currentStep < this.steps.length) this.currentStep++;
  }

  prevStep() {
    if (this.currentStep > 1) this.currentStep--;
  }

  goHome() {
    this.router.navigate(['/']);
  }

  submitBooking() {
  // Validate required fields
  if (!this.selectedBoardingPoint || !this.selectedDroppingPoint) {
    this.showValidationAlert('Please select boarding and dropping points');
    return;
  }

  // Validate passenger details
  if (this.passengerDetails.some(passenger => !passenger.name || !passenger.gender)) {
    this.showValidationAlert('Please fill all required passenger details');
    return;
  }

  // Validate contact details
  if (!this.contactDetails.email || !this.contactDetails.emergencyContact.name || 
      !this.contactDetails.emergencyContact.relation || !this.contactDetails.emergencyContact.phone) {
    this.showValidationAlert('Please fill all contact information');
    return;
  }

  // Calculate fare breakdown
  const baseFare = this.route.baseFare || this.bus.price;
  const taxes = Math.round(baseFare * 0.09); // Assuming 9% tax
  const discount = this.selectedSeats.length > 1 ? 150 : 0; // Discount for multiple seats
  const total = (baseFare * this.selectedSeats.length) + taxes - discount;

  // Prepare booking data
  const bookingData = {
    // Basic booking info
    bookingId: 'B' + Math.random().toString(36).substr(2, 8).toUpperCase(), // Generate random ID
    bookingDate: new Date().toISOString(),
    status: 'confirmed',
    
    // Bus and route details
    operator: this.bus.operator || 'Travels',
    busType: this.bus.type || 'AC Sleeper (2+1)',
    busNumber: this.bus.number,
    schedule: this.schedule._id,
    bus: this.bus,
    route: this.route,
    
    // Trip details
    departureTime: this.schedule.departureTime || '10:30 PM',
    arrivalTime: this.schedule.arrivalTime || '06:30 AM (+1 day)',
    from: this.route.from || 'Bangalore',
    to: this.route.to || 'Chennai',
    date: this.formatDate(this.schedule.departureDate) || '01 Aug, 2025',
    
    // Selected points
    boardingPoint: this.boardingPoints.find(p => p.location === this.selectedBoardingPoint),
    droppingPoint: this.droppingPoints.find(p => p.location === this.selectedDroppingPoint),
    
    // Passenger info
    seats: this.selectedSeats,
    passengers: this.selectedSeats.length,
    passengerDetails: this.passengerDetails,
    
    // Contact info
    contactDetails: this.contactDetails,
    
    // Fare breakdown
    fareDetails: {
      baseFare: baseFare * this.selectedSeats.length,
      taxes: taxes,
      discount: discount,
      total: total
    },
    
    // Additional fields
    
    feedback: ''
  };

  console.log('Booking submitted:', bookingData);
  this.router.navigate(['/payment'], { state: { booking: bookingData } });
}

// Helper function to format date
private formatDate(dateString: string): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    day: 'numeric', 
    month: 'short', 
    year: 'numeric' 
  });
}

showValidationAlert(message: string) {
  this.validationMessage = message;
  this.showValidationError = true;
}

closeValidationError() {
  this.showValidationError = false;
  this.validationMessage = '';
}
}