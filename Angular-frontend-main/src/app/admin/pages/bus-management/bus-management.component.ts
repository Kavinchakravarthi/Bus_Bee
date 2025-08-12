import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { BusService } from '../../services/bus.service';
import { Bus, Schedule, Amenity, MaintenanceRecord } from '../../models/bus.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bus-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container mx-auto px-4 py-8 bg-white">
      <!-- Tabs Navigation -->
      <div class="flex border-b border-gray-200 mb-6">
        <button 
          *ngFor="let tab of tabs"
          (click)="activeTab = tab.id"
          [class]="activeTab === tab.id ? 
                  'border-b-2 border-red-500 text-red-600 font-medium' : 
                  'text-gray-500 hover:text-red-500'"
          class="px-4 py-2 text-sm font-medium focus:outline-none"
        >
          {{ tab.label }} 
        </button>
      </div>

      <!-- Buses Tab Content -->
      <div *ngIf="activeTab === 'buses'" class="tab-content">
        <!-- Header and Add Bus Button -->
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold text-gray-800">Bus Management</h2>
          <button 
            (click)="openAddBusModal()"
            class="btn-primary px-4 py-2 rounded-lg flex items-center text-white"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
            </svg>
            Add Bus
          </button>
        </div>

        <!-- Bus Table -->
        <div class="bg-white rounded-lg shadow overflow-x-auto border border-gray-200">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bus ID</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bus Type</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reg. No.</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Seats</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Berth Structure</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr *ngFor="let bus of filteredBuses">
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ bus.id }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ bus.type }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ bus.registrationNumber }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ bus.capacity }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ bus.berthStructure }}</td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span [ngClass]="{
                    'bg-green-100 text-green-800': bus.status === 'active',
                    'bg-yellow-100 text-yellow-800': bus.status === 'maintenance',
                    'bg-red-100 text-red-800': bus.status === 'inactive'
                  }" class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full capitalize">
                    {{ bus.status }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <button  *ngIf="bus.id !== undefined" (click)="viewBus(bus.id)"  class="text-blue-600 hover:text-blue-900 mr-3" title="View">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                      <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd" />
                    </svg>
                  </button>
                  <button *ngIf="bus.id !== undefined" (click)="editBus(bus.id)" class="text-blue-600 hover:text-blue-900 mr-3" title="Edit">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                  </button>
                  <button *ngIf="bus.id !== undefined" (click)="deleteBus(bus.id)" class="text-red-600 hover:text-red-900" title="Delete">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
                    </svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Schedules Tab Content -->
      <div *ngIf="activeTab === 'schedules'" class="tab-content">
        <!-- Header and Add Schedule Button -->
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold text-gray-800">Schedule Management</h2>
          <button 
            (click)="openAddScheduleModal()"
            class="btn-primary px-4 py-2 rounded-lg flex items-center text-white"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
            </svg>
            Add Schedule
          </button>
        </div>

        <!-- Schedule Table -->
        <div class="bg-white rounded-lg shadow overflow-x-auto border border-gray-200">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Schedule ID</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bus</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">From</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">To</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Distance (km)</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Departure</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Arrival</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr *ngFor="let schedule of filteredSchedules">
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ schedule.scheduleId }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ getBusName(schedule.busId) }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ schedule.from }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ schedule.to }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ schedule.distance }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ schedule.departureDate | date:'shortDate' }} {{ schedule.departureTime }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ schedule.arrivalDate | date:'shortDate' }} {{ schedule.arrivalTime }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span [ngClass]="{
                    'bg-blue-100 text-blue-800': schedule.status === 'scheduled',
                    'bg-yellow-100 text-yellow-800': schedule.status === 'departed',
                    'bg-green-100 text-green-800': schedule.status === 'arrived',
                    'bg-red-100 text-red-800': schedule.status === 'cancelled'
                  }" class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full capitalize">
                    {{ schedule.status }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <button (click)="viewSchedule(schedule.scheduleId)" class="text-blue-600 hover:text-blue-900 mr-3" title="View">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                      <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd" />
                    </svg>
                  </button>
                  <button (click)="editSchedule(schedule.scheduleId)" class="text-blue-600 hover:text-blue-900 mr-3" title="Edit">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                  </button>
                  <button (click)="deleteSchedule(schedule.scheduleId)" class="text-red-600 hover:text-red-900" title="Delete">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
                    </svg>
                  </button>              
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Add/Edit Bus Modal -->
<div *ngIf="showBusModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
  <div class="bg-white rounded-lg shadow-xl w-full max-w-4xl">
    <div class="px-6 py-4 border-b border-gray-200">
      <h3 class="text-xl font-bold text-gray-800">{{ isEditMode ? 'Edit Bus' : 'Add New Bus' }}</h3>
    </div>
    <div class="p-6">
      <form (ngSubmit)="saveBus()">
        <!-- Step 1: Basic Information -->
        <div *ngIf="currentStep === 1" class="step-content">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label for="busType" class="block text-sm font-medium text-gray-700 mb-1">Bus Type*</label>
              <select id="busType" [(ngModel)]="currentBus.type" name="busType" required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
                <option *ngFor="let type of busTypes" [value]="type">{{ type }}</option>
              </select>
            </div>

            <div>
              <label for="totalSeats" class="block text-sm font-medium text-gray-700 mb-1">Total Seats*</label>
              <input type="number" id="totalSeats" [(ngModel)]="currentBus.capacity" name="totalSeats" required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
            </div>

            <div>
              <label for="berthStructure" class="block text-sm font-medium text-gray-700 mb-1">Berth Structure*</label>
              <input type="text" id="berthStructure" [(ngModel)]="currentBus.berthStructure" name="berthStructure" required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500"
                placeholder="Example: Lower:15,Upper:15">
            </div>

            <div>
              <label for="registrationNumber" class="block text-sm font-medium text-gray-700 mb-1">Registration Number*</label>
              <input type="text" id="registrationNumber" [(ngModel)]="currentBus.registrationNumber" name="registrationNumber" required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
            </div>

            <div>
              <label for="busStatus" class="block text-sm font-medium text-gray-700 mb-1">Status*</label>
              <select id="busStatus" [(ngModel)]="currentBus.status" name="busStatus" required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
                <option value="active">Active</option>
                <option value="maintenance">Maintenance</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Step 2: Service Information -->
        <div *ngIf="currentStep === 2" class="step-content">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label for="lastServiceDate" class="block text-sm font-medium text-gray-700 mb-1">Last Service Date*</label>
              <input type="date" id="lastServiceDate" [(ngModel)]="currentBus.lastServiceDate" name="lastServiceDate" required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
            </div>

            <div>
              <label for="nextServiceDate" class="block text-sm font-medium text-gray-700 mb-1">Next Service Date*</label>
              <input type="date" id="nextServiceDate" [(ngModel)]="currentBus.nextServiceDate" name="nextServiceDate" required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
            </div>
          </div>

          <div class="mt-6">
            <label class="block text-sm font-medium text-gray-700 mb-2">Amenities</label>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div *ngFor="let amenity of allAmenities" class="flex items-center">
                <input type="checkbox" [id]="'amenity-' + amenity.id" 
                  [checked]="isAmenitySelected(amenity.id)"
                  (change)="toggleAmenity(amenity.id)"
                  class="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded">
                <label [for]="'amenity-' + amenity.id" class="ml-2 block text-sm text-gray-700">
                  {{ amenity.name }}
                </label>
              </div>
            </div>
          </div>
        </div>

        <!-- Step 3: Maintenance History -->
        <div *ngIf="currentStep === 3" class="step-content">
          <div class="flex justify-between items-center mb-4">
            <h4 class="text-lg font-medium text-gray-700">Maintenance History</h4>
            <button type="button" (click)="addMaintenanceRecord()"
              class="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700">
              Add Maintenance Record
            </button>
          </div>
          
          <div *ngFor="let record of currentBus.maintenanceHistory; let i = index" class="mb-4 p-4 border border-gray-200 rounded-lg">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-medium text-gray-500 mb-1">Date</label>
                <input type="date" [(ngModel)]="record.date" [name]="'maintenanceDate' + i" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
              </div>
              <div>
                <label class="block text-xs font-medium text-gray-500 mb-1">Type</label>
                <input type="text" [(ngModel)]="record.type" [name]="'maintenanceType' + i" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
              </div>
              <div>
                <label class="block text-xs font-medium text-gray-500 mb-1">Mileage (km)</label>
                <input type="number" [(ngModel)]="record.mileage" [name]="'maintenanceMileage' + i" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
              </div>
              <div>
                <label class="block text-xs font-medium text-gray-500 mb-1">Cost (₹)</label>
                <input type="number" [(ngModel)]="record.cost" [name]="'maintenanceCost' + i" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
              </div>
              <div class="md:col-span-2">
                <label class="block text-xs font-medium text-gray-500 mb-1">Technician</label>
                <input type="text" [(ngModel)]="record.technician" [name]="'maintenanceTechnician' + i" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
              </div>
              <div class="md:col-span-2">
                <label class="block text-xs font-medium text-gray-500 mb-1">Description</label>
                <textarea [(ngModel)]="record.description" [name]="'maintenanceDesc' + i" rows="2"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500"></textarea>
              </div>
            </div>
            <div class="mt-2 flex justify-end">
              <button type="button" (click)="removeMaintenanceRecord(i)"
                class="px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200">
                Remove
              </button>
            </div>
          </div>
        </div>

        <!-- Navigation Buttons -->
        <div class="flex justify-between mt-8">
          <div>
            <button *ngIf="currentStep > 1" type="button" (click)="previousStep()"
              class="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
              Previous
            </button>
          </div>
          
          <div class="flex space-x-3">
            

            <button type="button" (click)="closeBusModal()"
              class="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
              Cancel
            </button>

            <button *ngIf="currentStep < 3" type="button" (click)="nextStep()"
              class="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
              Next
            </button>
            
            <button *ngIf="currentStep === 3" type="submit"
              class="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
              {{ isEditMode ? 'Update Bus' : 'Add Bus' }}
            </button>
            
            
          </div>
        </div>
      </form>
    </div>
  </div>
</div>


      <!-- View Bus Modal -->
<div *ngIf="showViewBusModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
  <div class="bg-white rounded-lg shadow-xl w-full max-w-4xl">
    <div class="px-6 py-4 border-b border-gray-200">
      <h3 class="text-xl font-bold text-gray-800">Bus Details</h3>
    </div>
    <div class="p-6">
      <!-- Step 1: Basic Information -->
      <div *ngIf="currentViewStep === 1" class="step-content">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 class="text-sm font-medium text-gray-500">Bus ID</h4>
            <p class="mt-1 text-sm text-gray-900">{{ viewedBus.id }}</p>
          </div>
          <div>
            <h4 class="text-sm font-medium text-gray-500">Bus Type</h4>
            <p class="mt-1 text-sm text-gray-900">{{ viewedBus.type }}</p>
          </div>
          <div>
            <h4 class="text-sm font-medium text-gray-500">Registration Number</h4>
            <p class="mt-1 text-sm text-gray-900">{{ viewedBus.registrationNumber }}</p>
          </div>
          <div>
            <h4 class="text-sm font-medium text-gray-500">Total Seats</h4>
            <p class="mt-1 text-sm text-gray-900">{{ viewedBus.capacity }}</p>
          </div>
          <div>
            <h4 class="text-sm font-medium text-gray-500">Berth Structure</h4>
            <p class="mt-1 text-sm text-gray-900">{{ viewedBus.berthStructure }}</p>
          </div>
          <div>
            <h4 class="text-sm font-medium text-gray-500">Status</h4>
            <span [ngClass]="{
              'bg-green-100 text-green-800': viewedBus.status === 'active',
              'bg-yellow-100 text-yellow-800': viewedBus.status === 'maintenance',
              'bg-red-100 text-red-800': viewedBus.status === 'inactive'
            }" class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full capitalize">
              {{ viewedBus.status }}
            </span>
          </div>
        </div>
      </div>

      <!-- Step 2: Service Information -->
      <div *ngIf="currentViewStep === 2" class="step-content">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 class="text-sm font-medium text-gray-500">Last Service Date</h4>
            <p class="mt-1 text-sm text-gray-900">{{ viewedBus.lastServiceDate | date }}</p>
          </div>
          <div>
            <h4 class="text-sm font-medium text-gray-500">Next Service Date</h4>
            <p class="mt-1 text-sm text-gray-900">{{ viewedBus.nextServiceDate | date }}</p>
          </div>
        </div>

        <div class="mt-6">
          <h4 class="text-sm font-medium text-gray-500">Amenities</h4>
          <div class="mt-2 flex flex-wrap gap-2">
            <span *ngFor="let amenity of viewedBus.amenities" 
              class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {{ amenity.name }}
            </span>
          </div>
        </div>
      </div>

      <!-- Step 3: Maintenance History -->
      <div *ngIf="currentViewStep === 3" class="step-content">
        <div class="flex justify-between items-center mb-4">
          <h4 class="text-lg font-medium text-gray-700">Maintenance History</h4>
        </div>
        
        <div class="max-h-[300px] overflow-y-auto border border-gray-200 rounded-lg p-2">
          <div *ngIf="!viewedBus.maintenanceHistory || viewedBus.maintenanceHistory.length === 0" 
                class="text-sm text-gray-500 text-center py-4">
            No maintenance records found.
          </div>
          
          <div *ngFor="let record of viewedBus.maintenanceHistory || []; let i = index" 
                class="mb-4 p-4 border border-gray-200 rounded-lg">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h5 class="text-xs font-medium text-gray-500">Date</h5>
                <p class="text-sm text-gray-900">{{ record.date | date }}</p>
              </div>
              <div>
                <h5 class="text-xs font-medium text-gray-500">Type</h5>
                <p class="text-sm text-gray-900">{{ record.type }}</p>
              </div>
              <div>
                <h5 class="text-xs font-medium text-gray-500">Mileage</h5>
                <p class="text-sm text-gray-900">{{ record.mileage }} km</p>
              </div>
              <div>
                <h5 class="text-xs font-medium text-gray-500">Cost</h5>
                <p class="text-sm text-gray-900">₹{{ record.cost }}</p>
              </div>
              <div>
                <h5 class="text-xs font-medium text-gray-500">Technician</h5>
                <p class="text-sm text-gray-900">{{ record.technician }}</p>
              </div>
              <div *ngIf="record.description" class="md:col-span-2">
                <h5 class="text-xs font-medium text-gray-500">Description</h5>
                <p class="text-sm text-gray-900">{{ record.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Navigation Buttons -->
      <div class="flex justify-between mt-8">
        <div>
          <button *ngIf="currentViewStep > 1" type="button" (click)="previousViewStep()"
            class="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
            Previous
          </button>
        </div>
        
        <div class="flex space-x-3">
          <button type="button" (click)="closeViewBusModal()"
            class="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
            Close
          </button>

          <button *ngIf="currentViewStep < 3" type="button" (click)="nextViewStep()"
            class="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
            Next
          </button>
        </div>
      </div>
    </div>
  </div>
</div>

      <!-- Add/Edit Schedule Modal -->
<div *ngIf="showScheduleModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
  <div class="bg-white rounded-lg shadow-xl w-full max-w-4xl">
    <div class="px-6 py-4 border-b border-gray-200">
      <h3 class="text-xl font-bold text-gray-800">{{ isEditMode ? 'Edit Schedule' : 'Add New Schedule' }}</h3>
    </div>
    <div class="p-6">
      <form (ngSubmit)="saveSchedule()">
        <!-- Step 1: Basic Information -->
        <div *ngIf="currentScheduleStep === 1" class="step-content">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label for="scheduleBus" class="block text-sm font-medium text-gray-700 mb-1">Bus*</label>
              <select id="scheduleBus" [(ngModel)]="currentSchedule.busId" name="scheduleBus" required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
                <option *ngFor="let bus of buses" [value]="bus.id">{{ bus.type }} ({{ bus.registrationNumber }})</option>
              </select>
            </div>

            <div>
              <label for="scheduleSource" class="block text-sm font-medium text-gray-700 mb-1">Source*</label>
              <input type="text" id="scheduleSource" [(ngModel)]="currentSchedule.from" name="scheduleSource" required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
            </div>

            <div>
              <label for="scheduleDestination" class="block text-sm font-medium text-gray-700 mb-1">Destination*</label>
              <input type="text" id="scheduleDestination" [(ngModel)]="currentSchedule.to" name="scheduleDestination" required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
            </div>

            <div>
              <label for="scheduleDistance" class="block text-sm font-medium text-gray-700 mb-1">Distance (km)*</label>
              <input type="number" id="scheduleDistance" [(ngModel)]="currentSchedule.distance" name="scheduleDistance" required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
            </div>

            <div>
              <label for="baseFare" class="block text-sm font-medium text-gray-700 mb-1">Base Fare*</label>
              <input type="number" id="baseFare" [(ngModel)]="currentSchedule.baseFare" name="baseFare" required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
            </div>

            <div>
              <label for="scheduleStatus" class="block text-sm font-medium text-gray-700 mb-1">Status*</label>
              <select id="scheduleStatus" [(ngModel)]="currentSchedule.status" name="scheduleStatus" required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
                <option value="scheduled">Scheduled</option>
                <option value="departed">Departed</option>
                <option value="arrived">Arrived</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Step 2: Timing Information -->
        <div *ngIf="currentScheduleStep === 2" class="step-content">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label for="departureDate" class="block text-sm font-medium text-gray-700 mb-1">Departure Date*</label>
              <input type="date" id="departureDate" [(ngModel)]="currentSchedule.departureDate" name="departureDate" required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
            </div>

            <div>
              <label for="departureTime" class="block text-sm font-medium text-gray-700 mb-1">Departure Time*</label>
              <input type="time" id="departureTime" [(ngModel)]="currentSchedule.departureTime" name="departureTime" required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
            </div>

            <div>
              <label for="arrivalDate" class="block text-sm font-medium text-gray-700 mb-1">Arrival Date*</label>
              <input type="date" id="arrivalDate" [(ngModel)]="currentSchedule.arrivalDate" name="arrivalDate" required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
            </div>

            <div>
              <label for="arrivalTime" class="block text-sm font-medium text-gray-700 mb-1">Arrival Time*</label>
              <input type="time" id="arrivalTime" [(ngModel)]="currentSchedule.arrivalTime" name="arrivalTime" required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
            </div>
          </div>

          <!-- Driver Information -->
          <div class="mt-6 p-4 border border-gray-200 rounded-lg">
            <h4 class="text-lg font-medium text-gray-700 mb-4">Driver Information</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label for="scheduleDriver" class="block text-sm font-medium text-gray-700 mb-1">Select Driver*</label>
                <select id="scheduleDriver" [(ngModel)]="currentSchedule.driverId" name="scheduleDriver" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
                  <option *ngFor="let driver of drivers" [value]="driver.driverId">
                    {{ driver.name }} (Exp: {{ driver.experience }} yrs)
                  </option>
                </select>
              </div>
              
              <div *ngIf="getSelectedDriver()">
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <h5 class="text-xs font-medium text-gray-500">Name</h5>
                    <p class="text-sm text-gray-900">{{ getSelectedDriver().name }}</p>
                  </div>
                  <div>
                    <h5 class="text-xs font-medium text-gray-500">Experience</h5>
                    <p class="text-sm text-gray-900">{{ getSelectedDriver().experience }} years</p>
                  </div>
                  <div>
                    <h5 class="text-xs font-medium text-gray-500">License No.</h5>
                    <p class="text-sm text-gray-900">{{ getSelectedDriver().licenseNumber }}</p>
                  </div>
                  <div>
                    <h5 class="text-xs font-medium text-gray-500">Contact</h5>
                    <p class="text-sm text-gray-900">{{ getSelectedDriver().phone }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Step 3: Route Details -->
        <div *ngIf="currentScheduleStep === 3" class="step-content">
          <!-- Via Stops -->
          <div class="mb-6">
            <div class="flex justify-between items-center mb-2">
              <label class="block text-sm font-medium text-gray-700">Via Stops</label>
              <button type="button" (click)="addViaStop()"
                class="text-sm text-red-600 hover:text-red-800">
                + Add Stop
              </button>
            </div>
            
            <div class="max-h-[100px] overflow-y-auto border border-gray-200 rounded-lg p-2">
              <div *ngFor="let stop of currentSchedule.viaStops; let i = index" class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3 items-end p-2">
                <div>
                  <label class="block text-xs font-medium text-gray-500 mb-1">Location</label>
                  <input type="text" [(ngModel)]="stop.location" [name]="'viaLocation' + i" required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
                </div>
                <div>
                  <label class="block text-xs font-medium text-gray-500 mb-1">Duration</label>
                  <input type="text" [(ngModel)]="stop.duration" [name]="'viaDuration' + i" required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500" placeholder="e.g. 30 mins">
                </div>
                <div>
                  <button type="button" (click)="removeViaStop(i)"
                    class="px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Pickup Points -->
          <div class="mb-6">
            <div class="flex justify-between items-center mb-2">
              <label class="block text-sm font-medium text-gray-700">Pickup Points</label>
              <button type="button" (click)="addPickupPoint()"
                class="text-sm text-red-600 hover:text-red-800">
                + Add Pickup Point
              </button>
            </div>
            
            <div class="max-h-[100px] overflow-y-auto border border-gray-200 rounded-lg p-2">
              <div *ngFor="let point of currentSchedule.pickupPoints; let i = index" class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3 items-end p-2">
                <div>
                  <label class="block text-xs font-medium text-gray-500 mb-1">Location</label>
                  <input type="text" [(ngModel)]="point.location" [name]="'pickupLocation' + i" required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
                </div>
                <div>
                  <label class="block text-xs font-medium text-gray-500 mb-1">Time</label>
                  <input type="time" [(ngModel)]="point.time" [name]="'pickupTime' + i" required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
                </div>
                <div>
                  <button type="button" (click)="removePickupPoint(i)"
                    class="px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Drop Points -->
          <div>
            <div class="flex justify-between items-center mb-2">
              <label class="block text-sm font-medium text-gray-700">Drop Points</label>
              <button type="button" (click)="addDropPoint()"
                class="text-sm text-red-600 hover:text-red-800">
                + Add Drop Point
              </button>
            </div>
            
            <div class="max-h-[100px] overflow-y-auto border border-gray-200 rounded-lg p-2">
              <div *ngFor="let point of currentSchedule.dropPoints; let i = index" class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3 items-end p-2">
                <div>
                  <label class="block text-xs font-medium text-gray-500 mb-1">Location</label>
                  <input type="text" [(ngModel)]="point.location" [name]="'dropLocation' + i" required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
                </div>
                <div>
                  <label class="block text-xs font-medium text-gray-500 mb-1">Time</label>
                  <input type="time" [(ngModel)]="point.time" [name]="'dropTime' + i" required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500">
                </div>
                <div>
                  <button type="button" (click)="removeDropPoint(i)"
                    class="px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Navigation Buttons -->
        <div class="flex justify-between mt-8">
          <div>
            <button *ngIf="currentScheduleStep > 1" type="button" (click)="previousScheduleStep()"
              class="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
              Previous
            </button>
          </div>
          
          <div class="flex space-x-3">
            <button type="button" (click)="closeScheduleModal()"
              class="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
              Cancel
            </button>

            <button *ngIf="currentScheduleStep < 3" type="button" (click)="nextScheduleStep()"
              class="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
              Next
            </button>
            
            <button *ngIf="currentScheduleStep === 3" type="submit"
              class="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
              {{ isEditMode ? 'Update Schedule' : 'Add Schedule' }}
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>
</div>

      <!-- View Schedule Modal -->
<div *ngIf="showViewScheduleModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
  <div class="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
    <div class="px-6 py-4 border-b border-gray-200">
      <h3 class="text-xl font-bold text-gray-800">Schedule Details</h3>
    </div>
    
    <div class="p-6">
      <!-- Step Indicators -->
      <div class="flex justify-center mb-6">
        <nav class="flex space-x-4" aria-label="Progress">
          <button *ngFor="let step of viewSteps; let i = index" 
                  (click)="setViewStep(i)"
                  class="px-3 py-2 text-sm font-medium"
                  [ngClass]="{
                    'text-red-600': currentViewScheduleStep === i,
                    'text-gray-500 hover:text-gray-700': currentViewScheduleStep !== i
                  }">
            <span class="flex items-center">
              <span class="flex-shrink-0">
                <span *ngIf="currentViewScheduleStep === i" class="flex items-center justify-center w-6 h-6 bg-red-600 rounded-full">
                  <span class="text-white text-xs">{{ i + 1 }}</span>
                </span>
                <span *ngIf="currentViewScheduleStep !== i" class="flex items-center justify-center w-6 h-6 border-2 border-gray-300 rounded-full">
                  <span class="text-gray-500 text-xs">{{ i + 1 }}</span>
                </span>
              </span>
              <span class="ml-2">{{ step }}</span>
            </span>
          </button>
        </nav>
      </div>

      <!-- Step 1: Basic Information -->
      <div *ngIf="currentViewScheduleStep === 0" class="step-content">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 class="text-sm font-medium text-gray-500">Schedule ID</h4>
            <p class="mt-1 text-sm text-gray-900">{{ viewedSchedule.scheduleId }}</p>
          </div>
          <div>
            <h4 class="text-sm font-medium text-gray-500">Bus</h4>
            <p class="mt-1 text-sm text-gray-900">{{ getBusName(viewedSchedule.busId) }}</p>
          </div>
          <div>
            <h4 class="text-sm font-medium text-gray-500">From</h4>
            <p class="mt-1 text-sm text-gray-900">{{ viewedSchedule.from }}</p>
          </div>
          <div>
            <h4 class="text-sm font-medium text-gray-500">To</h4>
            <p class="mt-1 text-sm text-gray-900">{{ viewedSchedule.to }}</p>
          </div>
          <div>
            <h4 class="text-sm font-medium text-gray-500">Distance</h4>
            <p class="mt-1 text-sm text-gray-900">{{ viewedSchedule.distance }} km</p>
          </div>
          <div>
            <h4 class="text-sm font-medium text-gray-500">Departure</h4>
            <p class="mt-1 text-sm text-gray-900">
              {{ viewedSchedule.departureDate | date }} {{ viewedSchedule.departureTime }}
            </p>
          </div>
          <div>
            <h4 class="text-sm font-medium text-gray-500">Arrival</h4>
            <p class="mt-1 text-sm text-gray-900">
              {{ viewedSchedule.arrivalDate | date }} {{ viewedSchedule.arrivalTime }}
            </p>
          </div>
          <div>
            <h4 class="text-sm font-medium text-gray-500">Available Seats</h4>
            <p class="mt-1 text-sm text-gray-900">{{ viewedSchedule.availableSeats }}</p>
          </div>
          <div>
            <h4 class="text-sm font-medium text-gray-500">Status</h4>
            <span [ngClass]="{
              'bg-blue-100 text-blue-800': viewedSchedule.status === 'scheduled',
              'bg-yellow-100 text-yellow-800': viewedSchedule.status === 'departed',
              'bg-green-100 text-green-800': viewedSchedule.status === 'arrived',
              'bg-red-100 text-red-800': viewedSchedule.status === 'cancelled'
            }" class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full capitalize">
              {{ viewedSchedule.status }}
            </span>
          </div>
        </div>
      </div>

      <!-- Step 2: Driver Information -->
      <div *ngIf="currentViewScheduleStep === 1" class="step-content">
        <div class="p-4 border border-gray-200 rounded-lg">
          <h4 class="text-lg font-medium text-gray-700 mb-4">Driver Information</h4>
          <div *ngIf="getDriverById(viewedSchedule.driverId)" class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h5 class="text-xs font-medium text-gray-500">Name</h5>
              <p class="text-sm text-gray-900">{{ getDriverById(viewedSchedule.driverId).name }}</p>
            </div>
            <div>
              <h5 class="text-xs font-medium text-gray-500">Experience</h5>
              <p class="text-sm text-gray-900">{{ getDriverById(viewedSchedule.driverId).experience }} years</p>
            </div>
            <div>
              <h5 class="text-xs font-medium text-gray-500">License Number</h5>
              <p class="text-sm text-gray-900">{{ getDriverById(viewedSchedule.driverId).licenseNumber }}</p>
            </div>
            <div>
              <h5 class="text-xs font-medium text-gray-500">Contact</h5>
              <p class="text-sm text-gray-900">{{ getDriverById(viewedSchedule.driverId).phone }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Step 3: Route Details -->
      <div *ngIf="currentViewScheduleStep === 2" class="step-content">
        <!-- Via Stops -->
        <div class="mb-6">
          <h4 class="text-lg font-medium text-gray-700 mb-4">Via Stops</h4>
          <div *ngIf="viewedSchedule.viaStops.length === 0" class="text-sm text-gray-500">
            No via stops added.
          </div>
          <div *ngFor="let stop of viewedSchedule.viaStops" class="mb-2 p-3 border border-gray-200 rounded-lg">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <h5 class="text-xs font-medium text-gray-500">Location</h5>
                <p class="text-sm text-gray-900">{{ stop.location }}</p>
              </div>
              <div>
                <h5 class="text-xs font-medium text-gray-500">Duration</h5>
                <p class="text-sm text-gray-900">{{ stop.duration }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Pickup Points -->
        <div class="mb-6">
          <h4 class="text-lg font-medium text-gray-700 mb-4">Pickup Points</h4>
          <div *ngFor="let point of viewedSchedule.pickupPoints" class="mb-2 p-3 border border-gray-200 rounded-lg">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <h5 class="text-xs font-medium text-gray-500">Location</h5>
                <p class="text-sm text-gray-900">{{ point.location }}</p>
              </div>
              <div>
                <h5 class="text-xs font-medium text-gray-500">Time</h5>
                <p class="text-sm text-gray-900">{{ point.time }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Drop Points -->
        <div>
          <h4 class="text-lg font-medium text-gray-700 mb-4">Drop Points</h4>
          <div *ngFor="let point of viewedSchedule.dropPoints" class="mb-2 p-3 border border-gray-200 rounded-lg">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <h5 class="text-xs font-medium text-gray-500">Location</h5>
                <p class="text-sm text-gray-900">{{ point.location }}</p>
              </div>
              <div>
                <h5 class="text-xs font-medium text-gray-500">Time</h5>
                <p class="text-sm text-gray-900">{{ point.time }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Navigation Buttons -->
    <div class="px-6 py-4 border-t border-gray-200 flex justify-between">
      <div>
        <button *ngIf="currentViewScheduleStep > 0" (click)="previousViewScheduleStep()"
          class="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
          Previous
        </button>
      </div>
      
      <div class="flex space-x-3">
        <button (click)="closeViewScheduleModal()"
          class="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
          Close
        </button>

        <button *ngIf="currentViewScheduleStep < viewSteps.length - 1" (click)="nextViewScheduleStep()"
          class="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
          Next
        </button>
      </div>
    </div>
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

    .tab-content {
      animation: fadeIn 0.3s ease-in-out;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
  `]
})
export class BusManagementComponent implements OnInit {
  // Tabs configuration
  tabs = [
    { id: 'buses', label: 'Buses' },
    { id: 'schedules', label: 'Schedules' }
  ];
  activeTab = 'buses';

  // Data arrays
  buses: Bus[] = [];
  filteredBuses: Bus[] = [];
  schedules: Schedule[] = [];
  filteredSchedules: Schedule[] = [];
  drivers: any[] = [];
  allAmenities: Amenity[] = [];
  maintenanceRecords: any[] = []; // Array to store pending records when not in edit mode

  // Bus types
  busTypes = ['AC Sleeper', 'Non-AC Seater', 'AC Seater', 'Volvo', 'Deluxe', 'Executive'];

  // Modal controls
  showBusModal = false;
  showScheduleModal = false;
  showViewBusModal = false;
  showViewScheduleModal = false;
  isEditMode = false;

  // Current items for editing/viewing
  currentBus: Bus = this.createEmptyBus();
  currentSchedule: Schedule = this.createEmptySchedule();
  viewedBus: Bus = this.createEmptyBus();
  viewedSchedule: Schedule = this.createEmptySchedule();

  constructor(private dataService: DataService, private busService: BusService, private router: Router) {}

  ngOnInit(): void {
    this.loadData();
  }
 
  private loadData(): void {
    this.busService.getBuses().subscribe((buses: Bus[]) => {
      this.buses = buses;
      this.filteredBuses = [...this.buses];
    });
    
    this.dataService.getSchedules().subscribe((schedulesFromBackend: any[]) => {
  this.schedules = schedulesFromBackend.map(schedule => {
    return {
      scheduleId: schedule.scheduleId || 0,
      busId: schedule.bus?.id || 0,
      routeId: schedule.route?.routeId || 0,
      from: schedule.route?.from || '',
      to: schedule.route?.to || '',
      distance: schedule.route?.distance || 0,
      departureDate: schedule.departureDate?.split('T')[0] || '',
      departureTime: schedule.departureTime || '',
      arrivalDate: schedule.arrivalDate?.split('T')[0] || '',
      arrivalTime: schedule.arrivalTime || '',
      availableSeats: schedule.bus?.capacity || 0, // or calculate remaining based on booking logic
      pickupPoints: schedule.route?.pickupPoints || [],
      dropPoints: schedule.route?.dropPoints || [],
      viaStops: schedule.route?.viaStops || [],
      driverId: schedule.driver?.driverId || 0,
      status: schedule.status || '',
      baseFare: schedule.route?.baseFare || 0
    };
  });

  this.filteredSchedules = [...this.schedules];
});


    this.dataService.getDrivers().subscribe((drivers) => {
      this.drivers = drivers;
    });

    this.allAmenities = this.dataService.getAmenities();
  }

  currentStep: number = 1;
  currentViewStep: number = 1;
  currentScheduleStep: number = 1;
  viewSteps = ['Basic Info', 'Driver', 'Route Details'];
  currentViewScheduleStep = 0;

nextStep(): void {
  if (this.currentStep < 3) {
    this.currentStep++;
  }
}

previousStep(): void {
  if (this.currentStep > 1) {
    this.currentStep--;
  }
}

nextViewStep(): void {
  if (this.currentViewStep < 3) {
    this.currentViewStep++;
  }
}

previousViewStep(): void {
  if (this.currentViewStep > 1) {
    this.currentViewStep--;
  }
}

nextScheduleStep(): void {
  if (this.currentScheduleStep < 3) {
    this.currentScheduleStep++;
  }
}

previousScheduleStep(): void {
  if (this.currentScheduleStep > 1) {
    this.currentScheduleStep--;
  }
}

nextViewScheduleStep() {
  if (this.currentViewScheduleStep < this.viewSteps.length - 1) {
    this.currentViewScheduleStep++;
  }
}

previousViewScheduleStep() {
  if (this.currentViewScheduleStep > 0) {
    this.currentViewScheduleStep--;
  }
}

setViewStep(index: number) {
  this.currentViewScheduleStep = index;
}


  // Bus methods
  private createEmptyBus(): Bus {
    return {
      id: 0,
      type: '',
      capacity: 0,
      berthStructure: '',
      registrationNumber: '',
      amenities: [],
      status: 'active',
      lastServiceDate: new Date().toISOString().split('T')[0],
      nextServiceDate: new Date().toISOString().split('T')[0],
      maintenanceHistory: []
    };
  }

  openAddBusModal(): void {
     this.currentStep = 1;
    this.isEditMode = false;
    this.currentBus = this.createEmptyBus();
    this.showBusModal = true;
  }

  editBus(id: number): void {
    const bus = this.buses.find(b => b.id === id);
    if (bus) {
      this.currentBus = JSON.parse(JSON.stringify(bus));
      this.isEditMode = true;
      this.showBusModal = true;
    }
  }

  viewBus(id: number): void {
    const bus = this.buses.find(b => b.id === id);
    if (bus) {
      this.viewedBus = JSON.parse(JSON.stringify(bus));
       this.currentViewStep = 1; 
      this.showViewBusModal = true;
      
  
    }
  }

  saveBus(): void {
    if (this.isEditMode) {
      this.busService.updateBus(this.currentBus).subscribe({
        next: (bus) => console.log('Updated!', bus),
        error: (err) => console.error('Update failed', err)
      });
    } else {
      this.busService.addBus(this.currentBus).subscribe({
        next: (createdBus) => {
          console.log('Bus created!', createdBus);
          let completed = 0;
          
          for (const record of this.maintenanceRecords) {
            this.busService.addMaintenanceRecord(createdBus.id, record).subscribe({
              next: (updatedBus) => {
                this.currentBus = updatedBus;
                if (++completed === this.maintenanceRecords.length) {
                  console.log('All records added');
                }
              }
            });
          }
        }
      });
    }
    this.loadData();
    
    this.closeBusModal();
     window.location.reload();
  }

  deleteBus(id: number): void {
    if (confirm('Are you sure you want to delete this bus?')) {
      this.busService.deleteBus(id).subscribe({
        next: (bus) => console.log('Created!', bus),
        error: (err) => console.error('Creation failed', err)
      });
      this.loadData();
       window.location.reload();
    }
  }

  closeBusModal(): void {
     this.currentStep = 1;
    this.showBusModal = false;
     window.location.reload();
  }

  closeViewBusModal(): void {
    this.showViewBusModal = false;

    
  }

  addMaintenanceRecord(): void {
  const newRecord = {
    date: new Date().toISOString(),
    type: 'Routine Check',
    mileage: 0,
    cost: 0,
    technician: 'Technician Name',
    description: 'Routine maintenance check'
  };

  if (this.isEditMode) {
    // Existing logic for edit mode
    this.busService.addMaintenanceRecord(this.currentBus.id, newRecord).subscribe({
      next: (updatedBus) => {
        this.currentBus = updatedBus;
        // Handle success (e.g., show notification)
      },
      error: (err) => {
        console.error('Error adding maintenance record:', err);
        // Handle error
      }
    });
  } else {
    // New logic for non-edit mode (store in array)
    this.maintenanceRecords.push(newRecord);
    alert('Default Maintenance record added and You can edit it later.');
    console.log('Maintenance record stored locally:', this.maintenanceRecords);
    // Optional: Show feedback that record was stored locally
  }
}

removeMaintenanceRecord(index: number): void {
  if (!this.currentBus?.id || index === undefined) return;

  this.busService.removeMaintenanceRecord(this.currentBus.id, index).subscribe({
    next: (updatedBus) => {
      this.currentBus = updatedBus;
      
    },
    error: (err) => {
      console.error('Error:', err);
     
    }
  });
}


  // Schedule methods
  private createEmptySchedule(): Schedule {
    return {
      scheduleId: 0,
      busId: 0,
      routeId: 0,
      from: '',
      to: '',
      distance: 0,
      departureDate: new Date().toISOString().split('T')[0],
      departureTime: '',
      arrivalDate: new Date().toISOString().split('T')[0],
      arrivalTime: '',
      availableSeats: 0,
      pickupPoints: [],
      dropPoints: [],
      viaStops: [],
      driverId: 0,
      status: 'scheduled',
      baseFare: 0
    };
  }

  openAddScheduleModal(): void {
    this.isEditMode = false;
    this.currentSchedule = this.createEmptySchedule();
     this.currentScheduleStep = 1; 
    this.showScheduleModal = true;
    
  }

  editSchedule(scheduleId: number): void {
    const schedule = this.schedules.find(s => s.scheduleId === scheduleId);
    if (schedule) {
      this.currentSchedule = JSON.parse(JSON.stringify(schedule));
      this.isEditMode = true;
      this.showScheduleModal = true;
    }
  }

  viewSchedule(scheduleId: number): void {
    const schedule = this.schedules.find(s => s.scheduleId === scheduleId);
    if (schedule) {
      this.viewedSchedule = JSON.parse(JSON.stringify(schedule));
      this.showViewScheduleModal = true;
    }
  }

  saveSchedule(): void { 
    if (this.isEditMode) {
      this.dataService.updateSchedule(this.currentSchedule).subscribe({
        next: () => {
          console.log('schedule updated successfully');
          this.loadData();
        },
        error: (error) => {
          console.error('Error updating schedule:', error);
        }
        
      });
    } else {
      console.log('Adding new schedule:', this.currentSchedule);
     this.dataService.addSchedule(this.currentSchedule).subscribe({
        next: () => {
          console.log('schedule added successfully', this.currentSchedule);
          this.loadData();
        },
        error: (error) => {
          console.error('Error adding schedule:', error);
        }
        
      }); 
    }
    this.loadData(); 
    this.closeScheduleModal();
  }

  deleteSchedule(scheduleId: number): void {
    if (confirm('Are you sure you want to delete this schedule?')) {
      this.dataService.deleteSchedule(scheduleId).subscribe(() => {
        this.loadData();
      });
    }
  }

  closeScheduleModal(): void {
    this.showScheduleModal = false;
  }

  closeViewScheduleModal(): void {
    this.showViewScheduleModal = false;
     this.currentViewScheduleStep = 0; 
  }

  addPickupPoint(): void {
    this.currentSchedule.pickupPoints.push({ location: '', time: '' });
  }

  removePickupPoint(index: number): void {
    this.currentSchedule.pickupPoints.splice(index, 1);
  }

  addDropPoint(): void {
    this.currentSchedule.dropPoints.push({ location: '', time: '' });
  }

  removeDropPoint(index: number): void {
    this.currentSchedule.dropPoints.splice(index, 1);
  }

  addViaStop(): void {
    this.currentSchedule.viaStops.push({ location: '', duration: '' });
  }

  removeViaStop(index: number): void {
    this.currentSchedule.viaStops.splice(index, 1);
  }

  // Helper methods
  getBusName(busId: number): string {
    const bus = this.buses.find(b => b.id === busId);
    return bus ? `${bus.type} (${bus.registrationNumber})` : 'Unknown';
  }

  getDriverById(driverId: number): any {
    return this.drivers.find(d => d.driverId === driverId);
  }

  getSelectedDriver(): any {
    return this.drivers.find(d => d.driverId === this.currentSchedule.driverId);
  }

  isAmenitySelected(amenityId: number): boolean {
    return this.currentBus.amenities.some(a => a.id === amenityId);
  }

  toggleAmenity(amenityId: number): void {
    const amenity = this.allAmenities.find(a => a.id === amenityId);
    if (!amenity) return;

    const index = this.currentBus.amenities.findIndex(a => a.id === amenityId);
    if (index >= 0) {
      this.currentBus.amenities.splice(index, 1);
    } else {
      this.currentBus.amenities.push({ ...amenity });
    }
  }


 

}