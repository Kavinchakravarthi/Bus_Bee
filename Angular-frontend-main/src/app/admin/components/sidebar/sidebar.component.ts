import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule, FormsModule],
  template: `
    <div class="sidebar border border-gray-200 w-16 md:w-64 flex-shrink-0 flex flex-col transition-all duration-300 ease-in-out">
      <!-- Logo - Collapsed on mobile -->
      <div class="p-4 md:p-6 flex items-center justify-center">
        <h1 class="text-xl md:text-2xl font-bold">
          <span class="hidden md:inline text-gradient">AdminPanel</span>
          <span class="md:hidden text-gradient">AP</span>
        </h1>
      </div>
      
      <!-- Admin Profile -->
      <div class="px-4 py-3 mb-6 mx-3 rounded-lg bg-white-800/50 border border-gray-200 backdrop-blur-sm">
        <div class="flex items-center">
          <!-- Avatar with subtle shadow -->
          <div class="relative">
            <div class="h-11 w-11 rounded-full bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-red-500/20">
              {{ adminData.name.charAt(0) }}
            </div>
            <!-- Online status indicator -->
            <div class="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-400 border-2 border-gray-100"></div>
          </div>
          
          <!-- User info -->
          <div class="ml-3 overflow-hidden">
            <p class="font-medium text-gray-900 text-sm truncate">{{ adminData.name }}</p>
            <p class="text-xs text-gray-400 truncate">{{ adminData.email }}</p>
          </div>
        </div>
      </div>
      
      <!-- Navigation -->
      <nav class="flex-1 px-2 md:px-4 overflow-y-auto">
        <div class="space-y-1">
          <a 
            routerLink="/admin/dashboard" 
            routerLinkActive="nav-item active" 
            class="nav-item w-full text-left px-2 md:px-4 py-2 md:py-3 rounded-lg flex items-center justify-center md:justify-start">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 md:mr-3 text-red-600" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
            <span class="hidden md:inline">Dashboard</span>
          </a>
          
          <a 
            routerLink="/admin/user-management" 
            routerLinkActive="nav-item active" 
            class="nav-item w-full text-left px-2 md:px-4 py-2 md:py-3 rounded-lg flex items-center justify-center md:justify-start">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 md:mr-3 text-red-600" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
            </svg>
            <span class="hidden md:inline">User Management</span>
          </a>

          <a 
            routerLink="/admin/bus-management" 
            routerLinkActive="nav-item active" 
            class="nav-item w-full text-left px-2 md:px-4 py-2 md:py-3 rounded-lg flex items-center justify-center md:justify-start">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 md:mr-3 text-red-600" viewBox="0 0 20 20" fill="currentColor">
              <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
              <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1v-1a1 1 0 011-1h2a1 1 0 011 1v1a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H19a1 1 0 001-1V5a1 1 0 00-1-1H3z" />
            </svg>
            <span class="hidden md:inline">Bus Management</span>
          </a>
          
          <a 
            routerLink="/admin/content-management" 
            routerLinkActive="nav-item active" 
            class="nav-item w-full text-left px-2 md:px-4 py-2 md:py-3 rounded-lg flex items-center justify-center md:justify-start">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 md:mr-3 text-red-600" viewBox="0 0 20 20" fill="currentColor">
              <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            <span class="hidden md:inline">Content Management</span>
          </a>
          
          
          <a 
            routerLink="/admin/reports" 
            routerLinkActive="nav-item active" 
            class="nav-item w-full text-left px-2 md:px-4 py-2 md:py-3 rounded-lg flex items-center justify-center md:justify-start">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 md:mr-3 text-red-600" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 0l-2 2a1 1 0 101.414 1.414L8 10.414l1.293 1.293a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            <span class="hidden md:inline">Reports</span>
          </a>
        </div>
      </nav>
      
      <!-- Sidebar Footer with Settings -->
      <div class="p-2 md:p-4 border-t border-gray-200">
        <div class="flex items-center justify-center md:justify-start cursor-pointer" (click)="openAdminModal()">
          <div class="h-8 w-8 md:h-10 md:w-10 rounded-full  flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 md:h-5 md:w-5 text-red-600" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clip-rule="evenodd" />
            </svg>
          </div>
          <div class="hidden md:block ml-3">
            <p class="text-sm font-medium">Settings</p>
            <p class="text-xs text-gray-400">Admin Preferences</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Admin Modal Backdrop -->
    <div *ngIf="showAdminModal" class="fixed inset-0 bg-black bg-opacity-50 z-40" (click)="closeAdminModal()"></div>

    <!-- Admin Modal -->
    <!-- Admin Modal -->
<div *ngIf="showAdminModal" class="fixed inset-0 flex items-center justify-center z-50 p-4">
  <div class="bg-white rounded-lg shadow-xl border border-gray-300 w-full max-w-md" (click)="$event.stopPropagation()">
    <div class="border-b border-gray-200 p-4 flex justify-between items-center">
      <h3 class="text-lg font-semibold text-gray-800">Edit Admin Profile</h3>
      <button (click)="closeAdminModal()" class="text-gray-400 hover:text-gray-600">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <div class="p-6 space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Name</label>
        <input [(ngModel)]="adminData.name" type="text"
          class="w-full px-3 py-2 border border-gray-300 bg-white text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent">
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <input [(ngModel)]="adminData.email" type="email"
          class="w-full px-3 py-2 border border-gray-300 bg-white text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent">
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">New Password</label>
        <input [(ngModel)]="newPassword" type="password"
          class="w-full px-3 py-2 border border-gray-300 bg-white text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
          placeholder="Password must be 6 characters">
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
        <input [(ngModel)]="confirmPassword" type="password"
          class="w-full px-3 py-2 border border-gray-300 bg-white text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
          placeholder="Retype new password">
      </div>
      <div class="flex space-x-3 pt-2">
        <button (click)="saveAdminChanges()"
          class="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md">Save Changes</button>
        <button (click)="closeAdminModal()"
          class="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-md border border-gray-300">Cancel</button>
      </div>
    </div>
  </div>
</div>

  `,
  styles: [`
    .sidebar {
      background: linear-gradient(135deg, #ffffffff 0%, #ffffffff 100%);
      box-shadow: 5px 0 15px rgba(112, 104, 104, 0.1);
      transition: all 0.3s ease-in-out;
      height: 90vh;
      position: sticky;
      top: 0;
    }
    
    .nav-item {
      transition: all 0.3s;
      border-left: 3px solid transparent;
    }
    
  
    
    .nav-item.active {
      background: rgba(255, 185, 185, 1);
      border-left: 3px solid red;
    }
    
    .text-gradient {
      background: linear-gradient(135deg, #ef4444 0%, #f59e0b 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    /* Mobile first approach */
    @media (max-width: 767px) {
      .sidebar {
        width: 4rem;
      }
    }

    /* Tablet */
    @media (min-width: 768px) and (max-width: 1023px) {
      .sidebar {
        width: 12rem;
      }
    }

    /* Desktop */
    @media (min-width: 1024px) {
      .sidebar {
        width: 16rem;
      }
    }
  `]
})
export class SidebarComponent {
  adminData = {
    name: "Kavin",
    email: "kavinchakravarthi2934@gmail.com"
  };
  newPassword = '';
  confirmPassword = '';
  showAdminModal = false;

  openAdminModal() {
    this.showAdminModal = true;
    document.body.classList.add('overflow-hidden');
  }

  closeAdminModal() {
    this.showAdminModal = false;
    this.newPassword = '';
    this.confirmPassword = '';
    document.body.classList.remove('overflow-hidden');
  }

  saveAdminChanges() {
    if (this.newPassword && this.newPassword !== this.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    if (this.newPassword && this.newPassword.length < 6) {
      alert('Password must be at least 6 characters');
      return;
    }

    // In a real app, you would hash the password and send to server
    alert('Admin details updated successfully');
    this.closeAdminModal();
  }
}