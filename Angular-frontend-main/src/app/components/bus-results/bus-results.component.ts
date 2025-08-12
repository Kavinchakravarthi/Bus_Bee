import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { DataService } from '../../admin/services/data.service';

@Component({
  selector: 'app-bus-results',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: `./bus-results.component.html`,
  styleUrls: ['./bus-results.component.css']
})
export class BusResultsComponent implements OnInit {
  schedules: any[] = [];
  filteredSchedules: any[] = [];

  source: string = '';
  destination: string = '';
  date: string = '';
  departureDate: Date = new Date();
  returnDate: Date = new Date(new Date().setDate(new Date().getDate() + 1));
  sortBy: string = 'departure';

  constructor(
    private dataService: DataService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Fetch schedules first
    this.dataService.getSchedules().subscribe((schedules: any[]) => {
      this.schedules = schedules;

      // Read query parameters and apply filter
      this.route.queryParams.subscribe(params => {
        this.source = params['from'] || '';
        this.destination = params['to'] || '';
        this.date = params['date'] || '';
        this.applyFilters();
      });
    });
  }

  applyFilters(): void {
    this.filteredSchedules = this.schedules.filter(s => {
      const matchesSource = this.source ? s.route.from.toLowerCase() === this.source.toLowerCase() : true;
      const matchesDestination = this.destination ? s.route.to.toLowerCase() === this.destination.toLowerCase() : true;
      const matchesDate = this.date ? new Date(s.departureDate).toISOString().split('T')[0] === this.date : true;
      return matchesSource && matchesDestination && matchesDate;
    });

    this.sortFiltered();
  }

  sortFiltered(): void {
    this.filteredSchedules.sort((a, b) => {
      if (this.sortBy === 'departure') {
        return a.departureTime.localeCompare(b.departureTime);
      } else if (this.sortBy === 'arrival') {
        return a.arrivalTime.localeCompare(b.arrivalTime);
      } else if (this.sortBy === 'price') {
        return a.route.baseFare - b.route.baseFare;
      } else {
        return b.bus.rating - a.bus.rating;
      }
    });
  }

  viewSeats(schedule: any): void {
    this.router.navigate(['/seats'], { queryParams: { scheduleId: schedule._id } });
  }

  viewProductShowcase(schedule: any): void {
    this.router.navigate(['/product-showcase'], { queryParams: { scheduleId: schedule._id } });
  }

  goHome(): void {
    this.router.navigate(['/']);
  }
}
