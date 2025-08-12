import { Component } from '@angular/core';
import { Router } from '@angular/router'; // Add this import

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class=" flex items-center justify-between px-6 py-4 bg-gray-50">
      <h2 class="text-xl font-semibold text-black">{{ title }}</h2>
      <div class="flex items-center space-x-4">
        <div class="flex items-center">
          <div class="dropdown relative inline-block">
            <div class="user-btn nav-link flex items-center gap-2 cursor-pointer text-black">
              <span>Admin</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              </svg>
              
            </div>
            
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    
    
    .dropdown:hover .dropdown-content {
      display: block;
    }
    
    .dropdown-content a {
      color: white;
      padding: 12px 16px;
      text-decoration: none;
      display: block;
      transition: background-color 0.3s;
    }
    
    .dropdown-content a:hover {
      background-color: #ef4444;
    }
    
    .user-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      cursor: pointer;
    }
    
    .user-btn:hover {
      color: #ef4444;
    }
  `]
})
export class HeaderComponent {
  title = 'Dashboard Overview';

  constructor(private router: Router) {} // Inject Router

  logout() {
    // Clear authentication data
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    
    // Navigate to home page
    this.router.navigate(['/login']); // Adjust the route as needed
    
    
  }
}