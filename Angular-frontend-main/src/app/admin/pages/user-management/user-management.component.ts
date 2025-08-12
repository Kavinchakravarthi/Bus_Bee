// user-management.component.ts (updated with white theme and new features)
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { BusService } from '../../services/bus.service';  
import { User,Schedule } from '../../models/user.model';
import { Booking } from '../../models/booking.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold text-gray-800">User Management</h2>
      <div class="flex space-x-4">
        <button 
          id="passengers-tab" 
          class="px-4 py-2 rounded transition-colors duration-200"
          [class]="activeTab === 'passengers' ? 
                  'bg-red-600 text-white shadow-md' : 
                  'bg-gray-200 text-gray-800 hover:bg-gray-300'"
          (click)="setActiveTab('passengers')">
          Passengers 
        </button>
        <button 
          id="drivers-tab" 
          class="px-4 py-2 rounded transition-colors duration-200"
          [class]="activeTab === 'drivers' ? 
                  'bg-red-600 text-white shadow-md' : 
                  'bg-gray-200 text-gray-800 hover:bg-gray-300'"
          (click)="setActiveTab('drivers')">
          Drivers
        </button>
      </div>
    </div>

    <!-- Passengers Section -->
    <div *ngIf="activeTab === 'passengers'" class="user-tab">
      <div class="flex justify-between items-center mb-4 text-black">
        <div class="flex items-center space-x-2">
          <input 
            type="text" 
            id="passenger-search" 
            [(ngModel)]="passengerSearch" 
            (ngModelChange)="resetPassengerPagination()"
            placeholder="Search passengers..." 
            class="px-4 py-2 border border-gray-300 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-black">
          
          <select 
            id="passenger-status-filter" 
            [(ngModel)]="passengerStatusFilter"
            (ngModelChange)="resetPassengerPagination()"
            class="px-4 py-2 border border-gray-300 bg-white text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent">
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="blocked">Blocked</option>
          </select>
          
          <select 
            id="passenger-gender-filter" 
            [(ngModel)]="passengerGenderFilter"
            (ngModelChange)="resetPassengerPagination()"
            class="px-4 py-2 border border-gray-300 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent">
            <option value="all">All Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
          
          <select 
            id="passenger-booking-filter" 
            [(ngModel)]="passengerBookingFilter"
            (ngModelChange)="resetPassengerPagination()"
            class="px-4 py-2 border border-gray-300 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent">
            <option value="all">All Bookings</option>
            <option value="has-bookings">Has Bookings</option>
            <option value="no-bookings">No Bookings</option>
          </select>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow overflow-x-auto border border-gray-200">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Gender</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bookings</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr *ngFor="let passenger of paginatedPassengers" class="hover:bg-gray-50">
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ passenger?.passengerId }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ passenger.name }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ passenger.email }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ passenger.phone }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ passenger.gender | titlecase }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900"></td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <span [class]="passenger.isBlocked ? 'text-red-600' : 'text-green-600'">
                  {{ passenger.isBlocked ? 'Blocked' : 'Active' }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium flex space-x-2">
                <button (click)="viewPassenger(passenger?.passengerId||0)" class="text-green-600 hover:text-green-800" title="View">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd" />
                  </svg>
                </button>
                <button (click)="toggleBlockPassenger(passenger)" class="text-yellow-600 hover:text-red-600" title="{{ passenger.isBlocked ? 'Unblock' : 'Block' }}">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M13.477 14.89A6 6 0 015.11 6.524l8.367 8.368zm1.414-1.414L6.524 5.11a6 6 0 018.367 8.367zM18 10a8 8 0 11-16 0 8 8 0 0116 0z" clip-rule="evenodd" />
                  </svg>
                </button>
              </td>
            </tr>
            <tr *ngIf="filteredPassengers.length === 0">
              <td colspan="8" class="px-6 py-4 text-center text-sm text-gray-500">No passengers found</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Passengers Pagination -->
      <div class="flex items-center justify-between mt-4 text-black" *ngIf="filteredPassengers.length > 0">
        <div class="text-sm text-gray-700">
          Showing {{ passengerStartIndex + 1 }} to {{ passengerEndIndex }} of {{ filteredPassengers.length }} passengers
        </div>
        <div class="flex space-x-2">
          <button 
            (click)="previousPassengerPage()" 
            [disabled]="passengerCurrentPage === 1"
            class="px-3 py-1 rounded border border-gray-300 bg-white text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50">
            Previous
          </button>
          <div class="flex space-x-1">
            <button 
              *ngFor="let page of passengerPageNumbers" 
              (click)="goToPassengerPage(page)"
              [class]="page === passengerCurrentPage ? 
                      'px-3 py-1 rounded bg-red-600 text-white' : 
                      'px-3 py-1 rounded border border-gray-300 bg-white text-gray-700 hover:bg-gray-50'">
              {{ page }}
            </button>
          </div>
          <button 
            (click)="nextPassengerPage()" 
            [disabled]="passengerCurrentPage === passengerTotalPages"
            class="px-3 py-1 rounded border border-gray-300 bg-white text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50">
            Next
          </button>
        </div>
        <div class="flex items-center">
          <span class="text-sm text-gray-700 mr-2">Items per page:</span>
          <select 
            [(ngModel)]="passengerItemsPerPage" 
            (ngModelChange)="changePassengerItemsPerPage()"
            class="px-2 py-1 border border-gray-300 bg-white rounded text-sm">
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Drivers Section -->
    <div *ngIf="activeTab === 'drivers'" class="user-tab">
      <div class="flex justify-between items-center mb-4 text-black">
        <div class="flex items-center space-x-2">
          <input 
            type="text" 
            id="driver-search" 
            [(ngModel)]="driverSearch" 
            (ngModelChange)="resetDriverPagination()"
            placeholder="Search drivers..." 
            class="px-4 py-2 border border-gray-300 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent">
          
          <select 
            id="driver-status-filter" 
            [(ngModel)]="driverStatusFilter"
            (ngModelChange)="resetDriverPagination()"
            class="px-4 py-2 border border-gray-300 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent">
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="on-leave">On Leave</option>
          </select>
          
          <select 
            id="driver-schedule-filter" 
            [(ngModel)]="driverScheduleFilter"
            (ngModelChange)="resetDriverPagination()"
            class="px-4 py-2 border border-gray-300 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent">
            <option value="all">All Schedules</option>
            <option value="has-schedules">Has Schedules</option>
            <option value="no-schedules">No Schedules</option>
          </select>
          
          <select 
            id="driver-experience-filter" 
            [(ngModel)]="driverExperienceFilter"
            (ngModelChange)="resetDriverPagination()"
            class="px-4 py-2 border border-gray-300 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent">
            <option value="all">All Experience</option>
            <option value="0-5">0-5 years</option>
            <option value="5-10">5-10 years</option>
            <option value="10+">10+ years</option>
          </select>
        </div>
        <button 
          (click)="openAddDriverModal()" 
          class="btn-primary px-4 py-2 rounded-lg flex items-center text-white">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clip-rule="evenodd" />
          </svg>
          Add Driver
        </button>
      </div>

      <div class="bg-white rounded-lg shadow overflow-x-auto border border-gray-200">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">License No.</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Experience</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Schedules</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead> 
          <tbody class="bg-white divide-y divide-gray-200">
            <tr *ngFor="let driver of paginatedDrivers" class="hover:bg-gray-50">
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ driver?.driverId }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ driver.name }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ driver.email }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ driver.licenseNumber }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ driver.experience }} years</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <span [class]="driver.status === 'active' ? 'text-green-600' : 'text-yellow-600'">
                  {{ driver.status | titlecase }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
               0
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium flex space-x-2">
                <button (click)="viewDriver(driver?.driverId||0)" class="text-green-600 hover:text-green-800" title="View">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd" />
                  </svg>
                </button>
                <button (click)="editDriver(driver?.driverId||0)" class="text-blue-600 hover:text-blue-800" title="Edit">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                  </svg>
                </button>
                <button (click)="deleteDriver(driver?.driverId||0)" class="text-red-600 hover:text-red-800" title="Delete">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
                  </svg>
                </button>
              </td>
            </tr>
            <tr *ngIf="filteredDrivers.length === 0">
              <td colspan="8" class="px-6 py-4 text-center text-sm text-gray-500">No drivers found</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Drivers Pagination -->
      <div class="flex items-center justify-between mt-4 text-black" *ngIf="filteredDrivers.length > 0">
        <div class="text-sm text-gray-700">
          Showing {{ driverStartIndex + 1 }} to {{ driverEndIndex }} of {{ filteredDrivers.length }} drivers
        </div>
        <div class="flex space-x-2">
          <button 
            (click)="previousDriverPage()" 
            [disabled]="driverCurrentPage === 1"
            class="px-3 py-1 rounded border border-gray-300 bg-white text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50">
            Previous
          </button>
          <div class="flex space-x-1">
            <button 
              *ngFor="let page of driverPageNumbers" 
              (click)="goToDriverPage(page)"
              [class]="page === driverCurrentPage ? 
                      'px-3 py-1 rounded bg-red-600 text-white' : 
                      'px-3 py-1 rounded border border-gray-300 bg-white text-gray-700 hover:bg-gray-50'">
              {{ page }}
            </button>
          </div>
          <button 
            (click)="nextDriverPage()" 
            [disabled]="driverCurrentPage === driverTotalPages"
            class="px-3 py-1 rounded border border-gray-300 bg-white text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50">
            Next
          </button>
        </div>
        <div class="flex items-center">
          <span class="text-sm text-gray-700 mr-2">Items per page:</span>
          <select 
            [(ngModel)]="driverItemsPerPage" 
            (ngModelChange)="changeDriverItemsPerPage()"
            class="px-2 py-1 border border-gray-300 bg-white rounded text-sm">
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Passenger View Modal -->
    <div *ngIf="showPassengerModal" class="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-xl">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-xl font-bold text-gray-800">Passenger Details</h3>
          <button (click)="closePassengerModal()" class="text-gray-500 hover:text-gray-700">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <!-- Basic Information (Left Side) -->
          <div class="space-y-4 p-4 border border-gray-200 rounded-lg">
            <h4 class="text-lg font-semibold border-b border-gray-200 pb-2 text-gray-800">Basic Information</h4>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <p class="text-sm text-gray-500">Passenger ID</p>
                <p class="mt-1 text-gray-800">{{ viewedPassenger.passengerId }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500">Name</p>
                <p class="mt-1 text-gray-800">{{ viewedPassenger.name }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500">Email</p>
                <p class="mt-1 text-gray-800 break-all">{{ viewedPassenger.email }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500">Phone</p>
                <p class="mt-1 text-gray-800">{{ viewedPassenger.phone }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500">Gender</p>
                <p class="mt-1 text-gray-800">{{ viewedPassenger.gender | titlecase }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500">Registered Date</p>
                <p class="mt-1 text-gray-800">{{ viewedPassenger.registeredDate | date:'mediumDate' }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500">Status</p>
                <p class="mt-1" [class.text-green-600]="!viewedPassenger.isBlocked" [class.text-red-600]="viewedPassenger.isBlocked">
                  {{ viewedPassenger.isBlocked ? 'Blocked' : 'Active' }}
                </p>
              </div>
            </div>
          </div>
          
          <!-- Additional Information (Right Side) -->
          <div class="space-y-4 p-4 border border-gray-200 rounded-lg">
            <h4 class="text-lg font-semibold border-b border-gray-200 pb-2 text-gray-800">Additional Information</h4>
            <div class="space-y-4">
              <div>
                <p class="text-sm text-gray-500">Address</p>
                <p class="mt-1 text-gray-800">{{ viewedPassenger.address || 'Not provided' }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500">Emergency Contact</p>
                <div class="mt-1 p-3 bg-gray-50 rounded">
                  <p class="text-gray-800 font-medium">{{ viewedPassenger.emergencyContact.name || 'Not provided' }}</p>
                  <p class="text-sm text-gray-600">{{ viewedPassenger.emergencyContact.relation || 'N/A' }}</p>
                  <p class="text-sm text-gray-600">{{ viewedPassenger.emergencyContact.phone || 'Not provided' }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Booking Statistics -->
        <div class="mb-6">
          <h4 class="text-lg font-semibold border-b border-gray-200 pb-2 mb-4 text-gray-800">Booking Statistics</h4>
          
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            <!-- Top Row Cards -->
            <div class="bg-red-50 p-4 rounded-lg border border-red-100">
              <p class="text-sm text-red-600">Total Bookings</p>
              <p class="text-2xl font-bold text-red-800">{{ getBookingStats().total }}</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg border border-green-100">
              <p class="text-sm text-green-600">Completed</p>
              <p class="text-2xl font-bold text-green-800">{{ getBookingStats().completed }}</p>
            </div>
            <div class="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <p class="text-sm text-blue-600">Upcoming</p>
              <p class="text-2xl font-bold text-blue-800">{{ getBookingStats().upcoming }}</p>
            </div>
          </div>
          
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <!-- Bottom Row Cards -->
            <div class="bg-yellow-50 p-4 rounded-lg border border-yellow-100">
              <p class="text-sm text-yellow-600">Cancelled</p>
              <p class="text-2xl font-bold text-yellow-800">{{ getBookingStats().cancelled }}</p>
            </div>
            <div class="bg-purple-50 p-4 rounded-lg border border-purple-100">
              <p class="text-sm text-purple-600">Total Spent</p>
              <p class="text-2xl font-bold text-purple-800">₹{{ getBookingStats().totalSpent }}</p>
            </div>
           <div class="bg-indigo-50 p-4 rounded-lg border border-indigo-100">
            <p class="text-sm text-indigo-600">Average Rating</p>
            <p class="text-2xl font-bold text-indigo-800">
              {{ getBookingStats().averageRating }}
            </p>
          </div>
          </div>
        </div>
        
        <!-- Booking History -->
        <div class="mb-6">
          <h4 class="text-lg font-semibold border-b border-gray-200 pb-2 mb-4 text-gray-800">Booking History</h4>
          
          <div *ngIf="viewedPassenger.bookings && viewedPassenger.bookings.length > 0; else noBookings">
            <div class="bg-white rounded-lg overflow-hidden border border-gray-200 overflow-x-auto">
              <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Booking ID</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Route</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Departure</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Seat</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fare</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-200">
                  <tr *ngFor="let booking of viewedPassenger.bookings" class="hover:bg-gray-50">
                    <td class="px-4 py-3 whitespace-nowrap text-sm text-gray-900">{{ booking.bookingId }}</td>
                    <td class="px-4 py-3 text-sm text-gray-900">{{ booking.route.from }} to {{ booking.route.to }}</td>
                    <td class="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                      {{ booking.departureDate | date:'shortDate' }}<br>
                      <span class="text-gray-500 text-xs">{{ booking.departureDate | date:'shortTime' }}</span>
                    </td>
                    <td class="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                      <span *ngIf="booking.seatNumber.includes('L') || booking.seatNumber.includes('U')">
                        {{ booking.seatNumber }} ({{ booking.seatNumber.startsWith('L') ? 'Lower' : 'Upper' }})
                      </span>
                      <span *ngIf="!booking.seatNumber.includes('L') && !booking.seatNumber.includes('U')">
                        {{ booking.seatNumber }} (Standard)
                      </span>
                    </td>
                    <td class="px-4 py-3 whitespace-nowrap text-sm text-gray-900">₹{{ booking.fare }}</td>
                    <td class="px-4 py-3 whitespace-nowrap text-sm">
                      <span [class]="getStatusClass(booking.status)">
                        {{ booking.status | titlecase }}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <ng-template #noBookings>
            <p class="text-gray-500 italic">No booking history found</p>
          </ng-template>
        </div>
        
        <div class="flex justify-end">
          <button (click)="closePassengerModal()" 
                  class="px-4 py-2 bg-gray-200 text-gray-800 hover:bg-gray-300 rounded transition-colors">
            Close
          </button>
        </div>
      </div>
    </div>

    <!-- Driver View Modal -->
    <div *ngIf="showDriverModal" class="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-xl">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-xl font-bold text-gray-800">Driver Details</h3>
          <button (click)="closeDriverModal()" class="text-gray-500 hover:text-gray-700">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <!-- Basic Information (Left Side) -->
          <div class="space-y-4 p-4 border border-gray-200 rounded-lg">
            <h4 class="text-lg font-semibold border-b border-gray-200 pb-2 text-gray-800">Basic Information</h4>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <p class="text-sm text-gray-500">Driver ID</p>
                <p class="mt-1 text-gray-800">{{ viewedDriver.driverId }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500">Name</p>
                <p class="mt-1 text-gray-800">{{ viewedDriver.name }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500">Email</p>
                <p class="mt-1 text-gray-800 break-all">{{ viewedDriver.email }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500">Gender</p>
                <p class="mt-1 text-gray-800">{{ viewedDriver.gender | titlecase }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500">License Number</p>
                <p class="mt-1 text-gray-800">{{ viewedDriver.licenseNumber }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500">Phone</p>
                <p class="mt-1 text-gray-800">{{ viewedDriver.phone }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500">Experience</p>
                <p class="mt-1 text-gray-800">{{ viewedDriver.experience }} years</p>
              </div>
              <div>
                <p class="text-sm text-gray-500">Status</p>
                <p class="mt-1" [class]="viewedDriver.status === 'active' ? 'text-green-600' : 'text-yellow-600'">
                  {{ viewedDriver.status | titlecase }}
                </p>
              </div>
            </div>
          </div>
          
          <!-- Additional Information (Right Side) -->
          <div class="space-y-4 p-4 border border-gray-200 rounded-lg">
            <h4 class="text-lg font-semibold border-b border-gray-200 pb-2 text-gray-800">Additional Information</h4>
            <div class="space-y-4">
              <div>
                <p class="text-sm text-gray-500">Address</p>
                <p class="mt-1 text-gray-800">{{ viewedDriver.address || 'Not provided' }}</p>
              </div>
              
              <div>
                <p class="text-sm text-gray-500">Emergency Contact</p>
                <div class="mt-1 p-3 bg-gray-50 rounded">
                  <p class="text-gray-800 font-medium">{{ viewedDriver.emergencyContact.name || 'Not provided' }}</p>
                  <p class="text-sm text-gray-600">{{ viewedDriver.emergencyContact.relation || 'N/A' }}</p>
                  <p class="text-sm text-gray-600">{{ viewedDriver.emergencyContact.phone || 'Not provided' }}</p>
                </div>
              </div>
              
              <div>
                <p class="text-sm text-gray-500">Available Timings</p>
                <div class="mt-2 space-y-2">
                  <div class="p-2 bg-gray-50 rounded">
                    <p class="text-sm font-medium text-gray-700">Weekdays</p>
                    <div *ngIf="viewedDriver.weekdayTimings && viewedDriver.weekdayTimings.length > 0; else noWeekdayTimings">
                    <ul class="mt-1 space-y-1">
                      <li *ngFor="let time of viewedDriver.weekdayTimings" class="text-sm text-gray-600">
                        {{ time.start }} - {{ time.end }}
                      </li>
                    </ul>
                  </div>
                  <ng-template #noWeekdayTimings>
                    <p class="text-sm text-gray-500 italic">No weekday timings set</p>
                  </ng-template>
                  </div>
                  <div class="p-2 bg-gray-50 rounded">
                    <p class="text-sm font-medium text-gray-700">Weekends</p>
                    <ul class="mt-1 space-y-1">
                      <li *ngFor="let time of viewedDriver.weekendTimings" class="text-sm text-gray-600">
                        {{ time.start }} - {{ time.end }}
                      </li>
                      <li *ngIf="!viewedDriver.weekendTimings || viewedDriver.weekendTimings.length === 0" class="text-sm text-gray-500 italic">
                        No timings set
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Assigned Schedules -->
        <div class="mb-6">
          <h4 class="text-lg font-semibold border-b border-gray-200 pb-2 mb-4 text-gray-800">Assigned Schedules</h4>
          
          <div *ngIf="viewedDriver.schedules && viewedDriver.schedules.length > 0; else noSchedules">
            <div class="bg-white rounded-lg overflow-hidden border border-gray-200 overflow-x-auto">
              <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Schedule ID</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Route</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bus</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Departure</th>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-200">
                  <tr *ngFor="let schedule of viewedDriver.schedules" class="hover:bg-gray-50">
                    <td class="px-4 py-3 whitespace-nowrap text-sm text-gray-900">{{ schedule.scheduleId }}</td>
                    <td class="px-4 py-3 text-sm text-gray-900">
                      {{ schedule.route.from }} to {{ schedule.route.to }}
                    </td>
                    <td class="px-4 py-3 text-sm text-gray-900">
                      {{ schedule.bus.type }} ({{ schedule.bus.registrationNumber }})
                    </td>
                    <td class="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                      {{ schedule.departureDate | date:'shortDate' }}<br>
                      <span class="text-gray-500 text-xs">{{ schedule.departureTime }}</span>
                    </td>
                    <td class="px-4 py-3 whitespace-nowrap text-sm">
                      <span [class]="getStatusClass(schedule.status)">
                        {{ schedule.status | titlecase }}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <ng-template #noSchedules>
            <p class="text-gray-500 italic">No assigned schedules found</p>
          </ng-template>
        </div>
        
        <div class="flex justify-end">
          <button (click)="closeDriverModal()" 
                  class="px-4 py-2 bg-gray-200 text-gray-800 hover:bg-gray-300 rounded transition-colors">
            Close
          </button>
        </div>
      </div>
    </div>

    <!-- Add/Edit Driver Modal -->
<div *ngIf="showDriverFormModal" class="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50 p-4 overflow-y-auto">
  <div class="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-xl">
    <div class="sticky top-0 bg-white py-2 border-b border-gray-200">
      <h3 class="text-xl font-bold text-gray-800 mb-2">
        {{ isEditDriverMode ? 'Edit Driver' : 'Add New Driver' }}
      </h3>
      
      <!-- Step Indicators -->
      <nav class="flex space-x-4 mb-4" aria-label="Progress">
        <button *ngFor="let step of driverSteps; let i = index" 
                (click)="setDriverStep(i)"
                class="px-3 py-1 text-sm font-medium"
                [ngClass]="{
                  'text-red-600': currentDriverStep === i,
                  'text-gray-500 hover:text-gray-700': currentDriverStep !== i
                }">
          <span class="flex items-center">
            <span class="flex-shrink-0">
              <span *ngIf="currentDriverStep === i" class="flex items-center justify-center w-6 h-6 bg-red-600 rounded-full">
                <span class="text-white text-xs">{{ i + 1 }}</span>
              </span>
              <span *ngIf="currentDriverStep !== i" class="flex items-center justify-center w-6 h-6 border-2 border-gray-300 rounded-full">
                <span class="text-gray-500 text-xs">{{ i + 1 }}</span>
              </span>
            </span>
            <span class="ml-2">{{ step }}</span>
          </span>
        </button>
      </nav>
    </div>
    
    <form (ngSubmit)="saveDriver()" class="space-y-6">
      <!-- Step 1: Basic Information -->
      <div *ngIf="currentDriverStep === 0" class="step-content">
        <div class="space-y-4 p-4 border border-gray-200 rounded-lg">
          <h4 class="text-lg font-semibold border-b border-gray-200 pb-2 text-gray-800">Basic Information</h4>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="mb-4">
              <label for="driverName" class="block text-sm font-medium text-gray-700 mb-1">Full Name*</label>
              <input type="text" id="driverName" 
                    [(ngModel)]="currentDriver.name" 
                    name="driverName"
                    class="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    required
                    placeholder="Enter driver's full name">
            </div>
            
            <div class="mb-4">
              <label for="driverEmail" class="block text-sm font-medium text-gray-700 mb-1">Email Address*</label>
              <input type="email" id="driverEmail" 
                    [(ngModel)]="currentDriver.email" 
                    name="driverEmail"
                    class="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    required
                    placeholder="Enter driver's email">
            </div>
            
            <div class="mb-4">
              <label for="gender" class="block text-sm font-medium text-gray-700 mb-1">Gender*</label>
              <select id="gender" [(ngModel)]="currentDriver.gender" name="gender" 
                      class="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-transparent" required>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div class="mb-4">
              <label for="licenseNumber" class="block text-sm font-medium text-gray-700 mb-1">License Number*</label>
              <input type="text" id="licenseNumber" [(ngModel)]="currentDriver.licenseNumber" name="licenseNumber" 
                    class="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-transparent" required>
            </div>
            
            <div class="mb-4">
              <label for="phone" class="block text-sm font-medium text-gray-700 mb-1">Phone Number*</label>
              <input type="tel" id="phone" [(ngModel)]="currentDriver.phone" name="phone" 
                    class="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-transparent" required>
            </div>
            
            <div class="mb-4">
              <label for="experience" class="block text-sm font-medium text-gray-700 mb-1">Experience (years)*</label>
              <input type="number" id="experience" [(ngModel)]="currentDriver.experience" name="experience" 
                    class="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-transparent" required min="0">
            </div>
            
            <div class="mb-4">
              <label for="status" class="block text-sm font-medium text-gray-700 mb-1">Status*</label>
              <select id="status" [(ngModel)]="currentDriver.status" name="status" 
                      class="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-transparent" required>
                <option value="active">Active</option>
                <option value="on-leave">On Leave</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <!-- Step 2: Contact & Availability -->
      <div *ngIf="currentDriverStep === 1" class="step-content">
        <div class="space-y-4 p-4 border border-gray-200 rounded-lg">
          <h4 class="text-lg font-semibold border-b border-gray-200 pb-2 text-gray-800">Contact & Availability</h4>
          
          <div class="mb-4">
            <label for="address" class="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <textarea id="address" [(ngModel)]="currentDriver.address" name="address" 
                      class="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-transparent" rows="3"></textarea>
          </div>
          
          <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-2">Emergency Contact</label>
            <div class="grid grid-cols-2 gap-4 mb-3">
              <div>
                <label for="emergencyContactName" class="block text-xs font-medium text-gray-600 mb-1">Name</label>
                <input type="text" id="emergencyContactName" [(ngModel)]="currentDriver.emergencyContact.name" name="emergencyContactName" 
                      class="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-transparent">
              </div>
              <div>
                <label for="emergencyContactRelation" class="block text-xs font-medium text-gray-600 mb-1">Relation</label>
                <select id="emergencyContactRelation" [(ngModel)]="currentDriver.emergencyContact.relation" name="emergencyContactRelation" 
                        class="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 text-black focus:ring-red-500 focus:border-transparent">
                  <option value="">Select Relation</option>
                  <option value="Father">Father</option>
                  <option value="Mother">Mother</option>
                  <option value="Brother">Brother</option>
                  <option value="Sister">Sister</option>
                  <option value="Wife">Wife</option>
                  <option value="Husband">Husband</option>
                  <option value="Friend">Friend</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
            <div>
              <label for="emergencyContactPhone" class="block text-xs font-medium text-gray-600 mb-1">Phone</label>
              <input type="tel" id="emergencyContactPhone" [(ngModel)]="currentDriver.emergencyContact.phone" name="emergencyContactPhone" 
                    class="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-transparent">
            </div>
          </div>
          
          <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-2">Available Timings</label>
            
            <div class="mb-3">
              <label class="block text-xs font-medium text-gray-600 mb-1">Weekdays</label>
              <div *ngFor="let time of currentDriver.weekdayTimings; let i = index" class="flex items-center space-x-2 mb-2">
                <input type="time" [(ngModel)]="time.start" name="weekdayStart{{i}}" 
                      class="px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-transparent">
                <span>to</span>
                <input type="time" [(ngModel)]="time.end" name="weekdayEnd{{i}}" 
                      class="px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-transparent">
                <button type="button" (click)="removeWeekdayTime(i)" class="text-red-600 hover:text-red-800">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
                  </svg>
                </button>
              </div>
              <button type="button" (click)="addWeekdayTime()" 
                      class="mt-1 px-3 py-1 text-sm bg-gray-100 text-gray-700 hover:bg-gray-200 rounded flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clip-rule="evenodd" />
                </svg>
                Add Weekday Time
              </button>
            </div>
            
            <div>
              <label class="block text-xs font-medium text-gray-600 mb-1">Weekends</label>
              <div *ngFor="let time of currentDriver.weekendTimings; let i = index" class="flex items-center space-x-2 mb-2">
                <input type="time" [(ngModel)]="time.start" name="weekendStart{{i}}" 
                      class="px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-transparent">
                <span>to</span>
                <input type="time" [(ngModel)]="time.end" name="weekendEnd{{i}}" 
                      class="px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-transparent">
                <button type="button" (click)="removeWeekendTime(i)" class="text-red-600 hover:text-red-800">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
                  </svg>
                </button>
              </div>
              <button type="button" (click)="addWeekendTime()" 
                      class="mt-1 px-3 py-1 text-sm bg-gray-100 text-gray-700 hover:bg-gray-200 rounded flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clip-rule="evenodd" />
                </svg>
                Add Weekend Time
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Step 3: Assigned Schedules (only in edit mode) -->
      <div *ngIf="currentDriverStep === 2 && isEditDriverMode" class="step-content">
        <div class="space-y-4 p-4 border border-gray-200 rounded-lg">
          <h4 class="text-lg font-semibold border-b border-gray-200 pb-2 text-gray-800">Assigned Schedules</h4>
          
          <div class="bg-gray-50 p-3 rounded border border-gray-200">
            <div *ngFor="let schedule of currentDriver.schedules" class="mb-2 last:mb-0">
              <div class="flex justify-between items-center">
                <div>
                  <p class="text-sm font-medium">{{ schedule.route.from }} to {{ schedule.route.to }}</p>
                  <p class="text-xs text-gray-600">
                    {{ schedule.departureDate }} at {{ schedule.departureTime }} | 
                    <span [class]="getStatusClass(schedule.status)">{{ schedule.status | titlecase }}</span>
                  </p>
                </div>
                <button type="button" (click)="removeSchedule(schedule.scheduleId)" class="text-red-600 hover:text-red-800">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
           
          </div>
        </div>
      </div>

      <!-- Navigation Buttons -->
      <div class="flex justify-between border-t border-gray-200 pt-4">
        <div>
          <button *ngIf="currentDriverStep > 0" type="button" (click)="previousDriverStep()" 
                  class="px-4 py-2 bg-gray-200 text-gray-800 hover:bg-gray-300 rounded">
            Previous
          </button>
        </div>
        
        <div class="flex space-x-3">
          <button type="button" (click)="closeDriverFormModal()" 
                  class="px-4 py-2 bg-gray-200 text-gray-800 hover:bg-gray-300 rounded">
            Cancel
          </button>

          <button *ngIf="currentDriverStep < (isEditDriverMode ? 2 : 1)" type="button" (click)="nextDriverStep()" 
                  class="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded">
            Next
          </button>
          
          <button *ngIf="currentDriverStep === (isEditDriverMode ? 2 : 1)" type="submit" 
                  class="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded">
            {{ isEditDriverMode ? 'Update' : 'Save' }}
          </button>
        </div>
      </div>
    </form>
  </div>
</div>
  `,
  styles: [`
    .btn-primary {
      background: linear-gradient(135deg, #ef4444 0%, #b91c1c 100%);
      transition: all 0.3s;
    }
    
    .btn-primary:hover {
      background: linear-gradient(135deg, #b91c1c 0%, #991b1b 100%);
      transform: translateY(-2px);
      box-shadow: 0 4px 15px rgba(239, 68, 68, 0.4);
    }

    .completed {
      color: #10B981;
    }

    .upcoming {
      color: #3B82F6;
    }

    .cancelled {
      color: #EF4444;
    }

    .active {
      color: #10B981;
    }

    .on-leave {
      color: #F59E0B;
    }
  `]
})
export class UserManagementComponent {
  activeTab: 'passengers' | 'drivers' = 'passengers';
  passengerSearch = '';
  passengerStatusFilter = 'all';
  passengerGenderFilter = 'all';
  passengerBookingFilter = 'all';
  driverSearch = '';
  driverStatusFilter = 'all';
  driverScheduleFilter = 'all';
  driverExperienceFilter = 'all';
  
  passengers: User[] = [];
  drivers: User[] = [];
  schedules: any[] = [];

  // Modal controls
  showPassengerModal = false;
  viewedPassenger: User = this.createEmptyPassenger();
  showDriverModal = false;
  viewedDriver: User = this.createEmptyDriver();
  showDriverFormModal = false;
  isEditDriverMode = false;
  currentDriver: User = this.createEmptyDriver();

  // Passenger pagination
  passengerCurrentPage = 1;
  passengerItemsPerPage = 10;
  passengerStartIndex = 0;
  passengerEndIndex = 0;
  passengerTotalPages = 1;

  // Driver pagination
  driverCurrentPage = 1;
  driverItemsPerPage = 10;
  driverStartIndex = 0;
  driverEndIndex = 0;
  driverTotalPages = 1;

  constructor(private dataService: DataService, private busService: BusService, private router: Router) {
    this.loadUsers();
  }

      private createEmptyPassenger(): User {
      return {
        _id: '',
        passengerId: 0,
        name: '',
        email: '',
        phone: '',
        gender: 'male',
        address: '',
        registeredDate: new Date(),
        isBlocked: false,
        emergencyContact: {
          name: '',
          relation: '',
          phone: ''
        },
        bookings: []
      };
    }

    private createEmptyDriver(): User {
      return {
        _id: '',
        driverId: 0,
        name: '',
        email: '',
        gender: 'male',
        licenseNumber: '',
        phone: '',
        experience: 0,
        address: '',
        status: 'active',
        emergencyContact: {
          name: '',
          relation: '',
          phone: ''
        },
        weekdayTimings: [],
        weekendTimings: [],
        schedules: [],
        rating: 0,
      };
    }

  private loadUsers(): void {
    this.dataService.getPassengers().subscribe(passengers => {
      this.passengers = passengers.map(p => ({
        ...p,
        bookings: p.bookings || []
      }));
    });

    this.dataService.getDrivers().subscribe(drivers => {
      this.drivers = drivers.map(d => ({
        ...d,
        schedules: d.schedules || []
      }));
    });

    
    this.updatePassengerPagination();
    this.updateDriverPagination();
    
  }

  // Filter methods
  get filteredPassengers(): User[] {
  return this.passengers.filter(passenger => {
    const matchesSearch = passenger.name.toLowerCase().includes(this.passengerSearch.toLowerCase()) ||
                        passenger.email.toLowerCase().includes(this.passengerSearch.toLowerCase()) ||
                        passenger.phone.includes(this.passengerSearch) ||
                        (passenger.passengerId !== undefined && passenger.passengerId.toString().includes(this.passengerSearch));
    
    const matchesStatus = this.passengerStatusFilter === 'all' || 
                        (this.passengerStatusFilter === 'active' && !passenger.isBlocked) ||
                        (this.passengerStatusFilter === 'blocked' && passenger.isBlocked);
    
    const matchesGender = this.passengerGenderFilter === 'all' || 
                        passenger.gender === this.passengerGenderFilter;
    
    const bookings = passenger.bookings || [];
    const matchesBooking = this.passengerBookingFilter === 'all' ||
                        (this.passengerBookingFilter === 'has-bookings' && bookings.length > 0) ||
                        (this.passengerBookingFilter === 'no-bookings' && bookings.length === 0);
    
    return matchesSearch && matchesStatus && matchesGender && matchesBooking;
  });
}

get filteredDrivers(): User[] {
  return this.drivers.filter(driver => {
    const licenseNumber = driver.licenseNumber || '';
    const matchesSearch = driver.name.toLowerCase().includes(this.driverSearch.toLowerCase()) ||
                        driver.email.toLowerCase().includes(this.driverSearch.toLowerCase()) ||
                        driver.phone.includes(this.driverSearch) ||
                        licenseNumber.toLowerCase().includes(this.driverSearch.toLowerCase()) || 
                        (driver.driverId !== undefined && driver.driverId.toString().includes(this.driverSearch));
    
    const matchesStatus = this.driverStatusFilter === 'all' || 
                        (this.driverStatusFilter === 'active' && driver.status === 'active') ||
                        (this.driverStatusFilter === 'on-leave' && driver.status === 'on-leave');
    
    const schedules = driver.schedules || [];
    const matchesSchedule = this.driverScheduleFilter === 'all' ||
                          (this.driverScheduleFilter === 'has-schedules' && schedules.length > 0) ||
                          (this.driverScheduleFilter === 'no-schedules' && schedules.length === 0);
    
    const experience = driver.experience || 0;
    const matchesExperience = this.driverExperienceFilter === 'all' ||
                            (this.driverExperienceFilter === '0-5' && experience >= 0 && experience <= 5) ||
                            (this.driverExperienceFilter === '5-10' && experience > 5 && experience <= 10) ||
                            (this.driverExperienceFilter === '10+' && experience > 10);
    
    return matchesSearch && matchesStatus && matchesSchedule && matchesExperience;
  });
}

  // Booking methods
  getPassengerBookings(passengerId: string): void {
    this.dataService.getBookingsById(passengerId).subscribe((p) => {
      this.viewedPassenger.bookings = p;
      console.log(this.viewedPassenger.bookings);
    });
}


  getBookingStats(): {
  total: number;
  completed: number;
  upcoming: number;
  cancelled: number;
  totalSpent: number;
  averageRating: string | number;
} {
  // Safely get bookings or empty array if undefined
  const bookings: Booking[] = (this.viewedPassenger.bookings as any[]) || [];

  // Count bookings by status
  const completed = bookings.filter(b => b.status === 'completed').length;
  const upcoming = bookings.filter(b => b.status === 'upcoming').length;
  const cancelled = bookings.filter(b => b.status === 'cancelled').length;

  // Calculate total spent on completed bookings
  const totalSpent = bookings
    .filter(b => b.status === 'completed')
    .reduce((sum, booking) => sum + booking.fare, 0);

  // Handle ratings safely
  const validRatings = bookings
    .filter(b => b.status === 'completed')
    .map(b => b.rating)
    .filter((rating): rating is number => typeof rating === 'number');

  const averageRating = validRatings.length > 0
    ? (validRatings.reduce((a, b) => a + b, 0) / validRatings.length)
    : 'N/A';

  return {
    total: bookings.length,
    completed,
    upcoming,
    cancelled,
    totalSpent,
    averageRating: typeof averageRating === 'number' 
      ? averageRating.toFixed(1) 
      : averageRating
  };
} 

 getDriverSchedules(driverId: string, callback: (schedules: Schedule[]) => void): void {
  this.dataService.getSchedules().subscribe((schedulesFromBackend: any[]) => {
    const filteredSchedules = schedulesFromBackend.filter(schedule =>
      schedule.driver?._id === driverId
    );

    const mappedSchedules = filteredSchedules.map(schedule => {
      return {
        scheduleId: schedule._id || '',
        route: {
          from: schedule.route?.from || '',
          to: schedule.route?.to || ''
        },
        bus: {
          type: schedule.bus?.type || '',
          registrationNumber: schedule.bus?.registrationNumber || ''
        },
        departureDate: schedule.departureDate?.split('T')[0] || '',
        departureTime: schedule.departureTime || '',
        status: schedule.status || ''
      };
    });

    callback(mappedSchedules);
  });
}


      // Timings methods
      addWeekdayTime(): void {
      if (!this.currentDriver.weekdayTimings) {
        this.currentDriver.weekdayTimings = [];
      }
      this.currentDriver.weekdayTimings.push({ start: '08:00', end: '17:00' });
    }

    removeWeekdayTime(index: number): void {
      if (this.currentDriver.weekdayTimings) {
        this.currentDriver.weekdayTimings.splice(index, 1);
      }
    }

    addWeekendTime(): void {
      if (!this.currentDriver.weekendTimings) {
        this.currentDriver.weekendTimings = [];
      }
      this.currentDriver.weekendTimings.push({ start: '09:00', end: '18:00' });
    }

    removeWeekendTime(index: number): void {
      if (this.currentDriver.weekendTimings) {
        this.currentDriver.weekendTimings.splice(index, 1);
      }
    }

  // Schedule management
  removeSchedule(scheduleId: number): void {
    if (!this.currentDriver || !this.currentDriver.schedules) return;
     this.dataService.deleteSchedule(scheduleId).subscribe({
    next: () => {
      // On success, remove from local array
     
      console.log('Schedule deleted successfully');
    },
    error: (err) => {
      console.error('Failed to delete schedule:', err);
    }
  });
  }

  

  


  // Paginated data
  get paginatedPassengers(): User[] {
    const filtered = this.filteredPassengers;
    this.passengerTotalPages = Math.ceil(filtered.length / this.passengerItemsPerPage);
    this.passengerStartIndex = (this.passengerCurrentPage - 1) * this.passengerItemsPerPage;
    this.passengerEndIndex = Math.min(this.passengerStartIndex + this.passengerItemsPerPage, filtered.length);
    return filtered.slice(this.passengerStartIndex, this.passengerEndIndex);
  }

  get paginatedDrivers(): User[] {
    const filtered = this.filteredDrivers;
    this.driverTotalPages = Math.ceil(filtered.length / this.driverItemsPerPage);
    this.driverStartIndex = (this.driverCurrentPage - 1) * this.driverItemsPerPage;
    this.driverEndIndex = Math.min(this.driverStartIndex + this.driverItemsPerPage, filtered.length);
    return filtered.slice(this.driverStartIndex, this.driverEndIndex);
  }

  // Page numbers for pagination controls
  get passengerPageNumbers(): number[] {
    const total = this.passengerTotalPages;
    const current = this.passengerCurrentPage;
    const maxVisible = 5; // Maximum number of page buttons to show
    
    if (total <= maxVisible) {
      return Array.from({length: total}, (_, i) => i + 1);
    }
    
    let start = Math.max(1, current - Math.floor(maxVisible / 2));
    let end = Math.min(total, start + maxVisible - 1);
    
    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }
    
    return Array.from({length: end - start + 1}, (_, i) => start + i);
  }

  get driverPageNumbers(): number[] {
    const total = this.driverTotalPages;
    const current = this.driverCurrentPage;
    const maxVisible = 5; // Maximum number of page buttons to show
    
    if (total <= maxVisible) {
      return Array.from({length: total}, (_, i) => i + 1);
    }
    
    let start = Math.max(1, current - Math.floor(maxVisible / 2));
    let end = Math.min(total, start + maxVisible - 1);
    
    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }
    
    return Array.from({length: end - start + 1}, (_, i) => start + i);
  }

  // Passenger pagination methods
  updatePassengerPagination(): void {
    this.passengerTotalPages = Math.ceil(this.filteredPassengers.length / this.passengerItemsPerPage);
    this.passengerCurrentPage = Math.min(this.passengerCurrentPage, this.passengerTotalPages || 1);
    this.passengerStartIndex = (this.passengerCurrentPage - 1) * this.passengerItemsPerPage;
    this.passengerEndIndex = Math.min(this.passengerStartIndex + this.passengerItemsPerPage, this.filteredPassengers.length);
  }

  resetPassengerPagination(): void {
    this.passengerCurrentPage = 1;
    this.updatePassengerPagination();
  }

  previousPassengerPage(): void {
    if (this.passengerCurrentPage > 1) {
      this.passengerCurrentPage--;
      this.updatePassengerPagination();
    }
  }

  nextPassengerPage(): void {
    if (this.passengerCurrentPage < this.passengerTotalPages) {
      this.passengerCurrentPage++;
      this.updatePassengerPagination();
    }
  }

  goToPassengerPage(page: number): void {
    if (page >= 1 && page <= this.passengerTotalPages) {
      this.passengerCurrentPage = page;
      this.updatePassengerPagination();
    }
  }

  changePassengerItemsPerPage(): void {
    this.resetPassengerPagination();
  }

  // Driver pagination methods
  updateDriverPagination(): void {
    this.driverTotalPages = Math.ceil(this.filteredDrivers.length / this.driverItemsPerPage);
    this.driverCurrentPage = Math.min(this.driverCurrentPage, this.driverTotalPages || 1);
    this.driverStartIndex = (this.driverCurrentPage - 1) * this.driverItemsPerPage;
    this.driverEndIndex = Math.min(this.driverStartIndex + this.driverItemsPerPage, this.filteredDrivers.length);
  }

  resetDriverPagination(): void {
    this.driverCurrentPage = 1;
    this.updateDriverPagination();
  }

  previousDriverPage(): void {
    if (this.driverCurrentPage > 1) {
      this.driverCurrentPage--;
      this.updateDriverPagination();
    }
  }

  nextDriverPage(): void {
    if (this.driverCurrentPage < this.driverTotalPages) {
      this.driverCurrentPage++;
      this.updateDriverPagination();
    }
  }

  goToDriverPage(page: number): void {
    if (page >= 1 && page <= this.driverTotalPages) {
      this.driverCurrentPage = page;
      this.updateDriverPagination();
    }
  }

  changeDriverItemsPerPage(): void {
    this.resetDriverPagination();
  }

  // Passenger actions
  viewPassenger(passengerId: number): void {
    const passenger = this.passengers.find(p => p.passengerId === passengerId);
    if (passenger) {
      this.viewedPassenger = {...passenger};
      this.showPassengerModal = true;
    }
  }

  toggleBlockPassenger(passenger: User): void {
  if (confirm(`Are you sure you want to ${passenger.isBlocked ? 'unblock' : 'block'} this passenger?`)) {
    const updatedPassenger = { ...passenger, isBlocked: !passenger.isBlocked };
    console.log(updatedPassenger)
    this.dataService.toggleBlockPassenger(updatedPassenger).subscribe({
      next: () => this.loadUsers(),
      error: (err) => console.error('Error blocking/unblocking passenger:', err)
    });
  } 
}


  closePassengerModal(): void {
    this.showPassengerModal = false;
  }

  // Driver actions
  viewDriver(driverId: number): void {
    const driver = this.drivers.find(d => d.driverId === driverId);
    if (driver) {
      this.viewedDriver = {...driver};
      this.showDriverModal = true;
    }
  }

  openAddDriverModal(): void {
    this.isEditDriverMode = false;
    this.currentDriver = this.createEmptyDriver();
    this.showDriverFormModal = true;
  }

  editDriver(driverId: number): void {
    const driver = this.drivers.find(d => d.driverId === driverId);
    if (driver) {
      this.currentDriver = {...driver};
      this.isEditDriverMode = true;
      this.showDriverFormModal = true;
    }
  }

  deleteDriver(driverId: number): void {
    if (confirm('Are you sure you want to delete this driver?')) {
      this.dataService.deleteDriver(driverId).subscribe({
        next: () => {
          console.log('Driver deleted successfully');
          this.loadUsers(); // Refresh the list
        },
        error: (error) => {
          console.error('Error deleting driver:', error);
        }
      });
    }
  }


  saveDriver(): void {
    if (this.isEditDriverMode) {
      this.dataService.updateDriver(this.currentDriver).subscribe({
        next: updated => console.log('Driver updated', updated),
        error: err => console.error('Update failed', err)
      });

    } else {
      this.dataService.addDriver(this.currentDriver).subscribe({
        next: (response) => {
          console.log('Driver added successfully:', response);
        },
        error: (error) => {
          console.error('Failed to add driver:', error);
        }
      });

    }
    this.closeDriverFormModal();
    this.loadUsers(); // Refresh the list
  }

  closeDriverModal(): void {
    this.showDriverModal = false;
  }
  driverSteps = ['Basic Info', 'Contact & Availability', 'Assigned Schedules'];
currentDriverStep = 0;

nextDriverStep() {
  if (this.isEditDriverMode) {
    if (this.currentDriverStep < 2) this.currentDriverStep++;
  } else {
    if (this.currentDriverStep < 1) this.currentDriverStep++;
  }
}

previousDriverStep() {
  if (this.currentDriverStep > 0) {
    this.currentDriverStep--;
  }
}

setDriverStep(index: number) {
  this.currentDriverStep = index;
}

  closeDriverFormModal(): void {
    this.showDriverFormModal = false;
     this.currentDriverStep = 0; 
  }

  // UI helpers
  setActiveTab(tab: 'passengers' | 'drivers'): void {
    this.activeTab = tab;
    if (tab === 'passengers') {
      this.updatePassengerPagination();
    } else {
      this.updateDriverPagination();
    }
  }

  getStatusClass(status: string): string {
    switch (status?.toLowerCase()) {
      case 'completed': return 'completed';
      case 'upcoming': return 'upcoming';
      case 'cancelled': return 'cancelled';
      case 'active': return 'active';
      case 'on-leave': return 'on-leave';
      default: return '';
    }
  }
}