import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertService } from './alert.service';

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="show" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
      <div class="bg-white border-l-8 border-green-500 rounded-lg shadow-lg px-6 py-4 max-w-2xl w-full flex items-center gap-4 animate-slide-down">
        <svg class="h-10 w-10 text-green-500 flex-shrink-0 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
        </svg>
        <div class="flex-1">
          <h4 class="text-lg font-bold text-green-600 mb-1">Alert</h4>
          <p class="text-gray-700 text-base">{{message}}</p>
        </div>
        <button (click)="close()" class="ml-4 px-4 py-2 bg-red-600 text-white rounded-md font-semibold shadow hover:bg-red-700 transition">OK</button>
      </div>
    </div>
  `
})
export class AlertComponent {
  show = false;
  message = '';

  constructor(private alertService: AlertService) {
    this.alertService.alertState$.subscribe(({ message }) => {
      this.message = message;
      this.show = true;
    });
  }

  close() {
    this.show = false;
  }
}