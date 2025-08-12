import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Chart, registerables } from 'chart.js';
import { map } from 'rxjs/operators';

interface Booking {
  bookingId: string;
  date: string;
  passenger: { name: string };
  from: string;
  to: string;
  fare: number;
  status: string;
}

interface SalesReport {
  date: string;
  ticketsSold: number;
  totalRevenue: number;
  popularRoute: string;
}

interface DateGroups {
  [key: string]: Booking[];
}

interface RouteCounts {
  [key: string]: number;
}

interface RouteRevenue {
  [key: string]: number;
}

interface DailyRevenue {
  [key: string]: number;
}

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.css']
})
export class ReportsComponent implements OnInit {
  allBookings: Booking[] = [];
  filteredSalesData: SalesReport[] = [];
  fromDate: string = '';
  toDate: string = '';
  today = new Date();
  showPrintView = false;

  constructor(private http: HttpClient) {
    Chart.register(...registerables);
  }

  ngOnInit(): void {
    this.setDefaultDateRange();
    this.loadBookingData().subscribe(bookings => {
      this.allBookings = bookings;
      this.generateSalesData();
      this.initCharts();
    });
  }

  loadBookingData() {
    return this.http.get<any[]>('http://localhost:3000/api/bookings').pipe(
      map(response => response.map(booking => ({
        bookingId: booking.bookingId,
        date: booking.date,
        passenger: { name: booking.passenger.name },
        from: booking.from,
        to: booking.to,
        fare: booking.fare,
        status: booking.status
      })))
    );
  }

  setDefaultDateRange(): void {
    const today = new Date();
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(today.getDate() - 7);
    
    this.fromDate = sevenDaysAgo.toISOString().split('T')[0];
    this.toDate = today.toISOString().split('T')[0];
  }

  generateSalesData(): void {
    // Initialize with proper type
    const dateGroups: DateGroups = {};

    // Group bookings by date to create sales data
    this.allBookings.forEach((booking: Booking) => {
      const date = booking.date.split(',')[0].trim();
      if (!dateGroups[date]) {
        dateGroups[date] = [];
      }
      dateGroups[date].push(booking);
    });

    // Convert to sales report format
    this.filteredSalesData = Object.keys(dateGroups).map(date => {
      const bookings = dateGroups[date];
      return {
        date,
        ticketsSold: bookings.length,
        totalRevenue: bookings.reduce((sum: number, b: Booking) => sum + b.fare, 0),
        popularRoute: this.getPopularRoute(bookings)
      };
    });
  }

  getPopularRoute(bookings: Booking[]): string {
    const routeCounts: RouteCounts = {};

    bookings.forEach((booking: Booking) => {
      const route = `${booking.from} to ${booking.to}`;
      routeCounts[route] = (routeCounts[route] || 0) + 1;
    });

    const sorted = Object.entries(routeCounts).sort((a, b) => b[1] - a[1]);
    return sorted[0]?.[0] || 'N/A';
  }

  getTotalTickets(): number {
    return this.filteredSalesData.reduce((sum: number, report: SalesReport) => sum + report.ticketsSold, 0);
  }

  getTotalRevenue(): number {
    return this.filteredSalesData.reduce((sum: number, report: SalesReport) => sum + report.totalRevenue, 0);
  }

  getAverageRevenue(): number {
    return this.filteredSalesData.length ? 
      this.getTotalRevenue() / this.filteredSalesData.length : 0;
  }

  generateTicketSalesReport(): void {
    if (!this.fromDate || !this.toDate) {
      alert('Please select both from and to dates');
      return;
    }
    
    const fromDateObj = new Date(this.fromDate);
    const toDateObj = new Date(this.toDate);
    
    if (fromDateObj > toDateObj) {
      alert('From date cannot be after To date');
      return;
    }
    
    const filteredBookings = this.allBookings.filter((booking: Booking) => {
      const bookingDate = new Date(booking.date);
      return bookingDate >= fromDateObj && bookingDate <= toDateObj;
    });

    // Regenerate sales data with filtered bookings
    const dateGroups: DateGroups = {};

    filteredBookings.forEach((booking: Booking) => {
      const date = booking.date.split(',')[0].trim();
      if (!dateGroups[date]) {
        dateGroups[date] = [];
      }
      dateGroups[date].push(booking);
    });

    this.filteredSalesData = Object.keys(dateGroups).map(date => {
      const bookings = dateGroups[date];
      return {
        date,
        ticketsSold: bookings.length,
        totalRevenue: bookings.reduce((sum: number, b: Booking) => sum + b.fare, 0),
        popularRoute: this.getPopularRoute(bookings)
      };
    });
    
    if (this.filteredSalesData.length === 0) {
      alert('No data found for the selected date range');
    }
  }

  printReport(): void {
    if (this.filteredSalesData.length === 0) {
      alert('No data to print. Please generate a report first.');
      return;
    }

    this.showPrintView = true;
    
    setTimeout(() => {
      window.print();
      this.showPrintView = false;
    }, 100);
  }

  initCharts(): void {
    // Revenue by Route Chart
    const revenueCtx = document.getElementById('revenueChart') as HTMLCanvasElement;
    const routeRevenue = this.getRevenueByRoute();
    new Chart(revenueCtx, {
      type: 'bar',
      data: {
        labels: routeRevenue.labels,
        datasets: [{
          label: 'Revenue (₹)',
          data: routeRevenue.values,
          backgroundColor: 'rgba(239, 68, 68, 0.5)',
          borderColor: 'rgba(239, 68, 68, 1)',
          borderWidth: 1
        }]
      },
      options: this.getChartOptions('Revenue by Route (₹)')
    });

    // Daily Revenue Chart
    const monthlyRevenueCtx = document.getElementById('monthlyRevenueChart') as HTMLCanvasElement;
    const dailyRevenue = this.getDailyRevenue();
    new Chart(monthlyRevenueCtx, {
      type: 'line',
      data: {
        labels: dailyRevenue.dates,
        datasets: [{
          label: 'Daily Revenue (₹)',
          data: dailyRevenue.values,
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          borderColor: 'rgba(239, 68, 68, 1)',
          borderWidth: 2,
          tension: 0.1,
          fill: true
        }]
      },
      options: this.getChartOptions('Daily Revenue (₹)')
    });
  }

  getRevenueByRoute(): { labels: string[], values: number[] } {
    const routeRevenue: RouteRevenue = {};

    this.allBookings.forEach((booking: Booking) => {
      const route = `${booking.from} to ${booking.to}`;
      routeRevenue[route] = (routeRevenue[route] || 0) + booking.fare;
    });

    // Sort by revenue and take top 5
    const sorted = Object.entries(routeRevenue)
      .sort((a: [string, number], b: [string, number]) => b[1] - a[1])
      .slice(0, 5);

    return {
      labels: sorted.map(item => item[0]),
      values: sorted.map(item => item[1])
    };
  }

  getDailyRevenue(): { dates: string[], values: number[] } {
    const dailyRevenue: DailyRevenue = {};

    this.allBookings.forEach((booking: Booking) => {
      const date = booking.date.split(',')[0].trim();
      dailyRevenue[date] = (dailyRevenue[date] || 0) + booking.fare;
    });

    // Sort by date
    const sorted = Object.entries(dailyRevenue)
      .sort((a: [string, number], b: [string, number]) => 
        new Date(a[0]).getTime() - new Date(b[0]).getTime());

    return {
      dates: sorted.map(item => item[0]),
      values: sorted.map(item => item[1])
    };
  }

  getChartOptions(title: string): any {
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
          labels: { color: '#374151' }
        },
        title: {
          display: true,
          text: title,
          color: '#374151',
          font: { size: 14 }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(0, 0, 0, 0.05)' },
          ticks: {
            color: '#6b7280',
            callback: (value: any) => '₹' + value.toLocaleString()
          }
        },
        x: {
          grid: { color: 'rgba(0, 0, 0, 0.05)' },
          ticks: { color: '#6b7280' }
        }
      }
    };
  }
}