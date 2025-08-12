import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoadingService } from './loading.service';

@Component({
  selector: 'app-loading',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="loading" class="fixed inset-0 z-[999] flex items-center justify-center bg-black bg-opacity-40">
      <div class="flex flex-col items-center">
        <svg class="animate-spin h-12 w-12 text-white mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
        </svg>
        <span class="text-white text-lg font-semibold">Loading...</span>
      </div>
    </div>
  `
})
export class LoadingComponent {
  loading = false;
  constructor(private loadingService: LoadingService) {
    this.loadingService.loading$.subscribe(val => this.loading = val);
  }
}
