import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-login', 
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HttpClientModule],
  template: `
    <ng-container *ngIf="showAlert">
      <div class="fixed inset-0 bg-red-100 bg-opacity-10 z-[9998] transition-opacity" style="position: fixed !important; top: 0 !important; left: 0 !important; width: 100vw !important; height: 100vh !important;"></div>
      <div class="fixed top-0 left-0 w-full flex justify-center z-[9999] animate-slide-down" style="position: fixed !important; top: 0 !important; left: 0 !important; width: 100vw !important;">
        <div class="bg-white border-l-8 border-green-500 rounded-lg shadow-lg px-6 py-4 mt-4 mx-2 max-w-2xl w-128 flex items-center gap-4 relative z-[10000]">
          <svg class="h-10 w-10 text-green-500 flex-shrink-0 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
          <div class="flex-1">
            <h4 class="text-lg font-bold text-green-600 mb-1">Thank You!</h4>
            <p class="text-gray-700 text-base">{{alertMessage}}</p>
          </div>
          <button (click)="goHome()" class="ml-4 px-4 py-2 bg-red-600 text-white rounded-md font-semibold shadow hover:bg-red-700 transition">Go Home</button>
        </div>
      </div>
    </ng-container>
    <div class="fixed inset-0 bg-gray-50 overflow-y-auto flex flex-col justify-center items-center px-4 py-6">
      <!-- Success Popup -->
      <div *ngIf="showSuccessPopup" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]" style="position: fixed !important; top: 0 !important; left: 0 !important; width: 100vw !important; height: 100vh !important;">
        <div class="bg-white rounded-xl p-6 sm:p-8 max-w-sm w-full mx-4 shadow-2xl transform transition-all duration-300 scale-95 animate-fade-in relative z-[10000]">
          <div class="flex justify-center mb-4">
            <div class="h-14 w-14 sm:h-16 sm:w-16 bg-green-100 rounded-full flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 sm:h-10 sm:w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
          <h3 class="text-lg sm:text-xl font-bold text-gray-900 text-center font-poppins mb-2">Login Successful!</h3>
          <p class="text-sm sm:text-base text-gray-600 text-center mb-4 sm:mb-6">You have successfully logged in to your account.</p>
          <button 
            (click)="closePopup()"
            class="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition"
          >
            Continue to Dashboard
          </button>
        </div>
      </div>

      <div class="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center mt-12">
        <div class="flex items-center w-full justify-center mb-4">
          <button (click)="goHome()" class="flex items-center text-red-600 hover:text-red-700 font-medium mr-2 sm:mr-3 text-sm sm:text-base">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          <h2 class="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 font-poppins">
            Sign in to your account
          </h2>
        </div>
        <p class="mt-1 sm:mt-2 text-center text-xs sm:text-sm text-gray-600">
          Or
          <a routerLink="/signup" class="font-medium text-red-600 hover:text-red-500">
            create a new account
          </a>
        </p>
      </div>

      <div class="mt-6 sm:mt-8 w-full sm:mx-auto sm:w-full sm:max-w-md">
        <div class="bg-white py-6 sm:py-8 px-4 sm:px-6 shadow sm:rounded-lg">
          <form class="space-y-4 sm:space-y-6" (ngSubmit)="onSubmit()" #loginForm="ngForm">
            <div>
              <label for="email" class="block text-xs sm:text-sm font-medium text-gray-700">
                Email address
              </label>
              <div class="mt-1">
                <input 
                  id="email" 
                  name="email" 
                  type="email" 
                  [(ngModel)]="email"
                  #emailInput="ngModel"
                  autocomplete="email" 
                  required 
                  email
                  pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
                  class="appearance-none block w-full px-3 py-2 text-xs sm:text-sm border rounded-md shadow-sm placeholder-gray-400 focus:outline-none"
                  [class.border-gray-300]="!emailInput.invalid || (!emailInput.touched && !loginForm.submitted)"
                  [class.border-red-300]="(emailInput.invalid && (emailInput.touched || loginForm.submitted))"
                  [class.focus:ring-red-500]="emailInput.invalid"
                  [class.focus:border-red-500]="emailInput.invalid"
                >
                <div *ngIf="emailInput.invalid && (emailInput.touched || loginForm.submitted)" class="mt-1 text-xs sm:text-sm text-red-600">
                  <span *ngIf="emailInput.errors?.['required']">Email is required</span>
                  <span *ngIf="emailInput.errors?.['email'] || emailInput.errors?.['pattern']">Please enter a valid email address</span>
                </div>
              </div>
            </div>

            <div>
              <label for="password" class="block text-xs sm:text-sm font-medium text-gray-700">
                Password
              </label>
              <div class="mt-1 relative">
                <input 
                  id="password" 
                  name="password" 
                  type="{{ showPassword ? 'text' : 'password' }}" 
                  [(ngModel)]="password"
                  #passwordInput="ngModel"
                  autocomplete="current-password" 
                  required 
                  minlength="8"
                  [disabled]="!email"
                  class="appearance-none block w-full px-3 py-2 text-xs sm:text-sm border rounded-md shadow-sm placeholder-gray-400 focus:outline-none"
                  [class.border-gray-300]="!passwordInput.invalid || (!passwordInput.touched && !loginForm.submitted)"
                  [class.border-red-300]="(passwordInput.invalid && (passwordInput.touched || loginForm.submitted))"
                  [class.focus:ring-red-500]="passwordInput.invalid"
                  [class.focus:border-red-500]="passwordInput.invalid"
                >
                <div class="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <button 
                    type="button" 
                    class="text-gray-500 hover:text-gray-600"
                    (click)="togglePasswordVisibility()"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path *ngIf="!showPassword" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path *ngIf="!showPassword" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      <path *ngIf="showPassword" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  </button>
                </div>
                <div *ngIf="passwordInput.invalid && (passwordInput.touched || loginForm.submitted)" class="mt-1 text-xs sm:text-sm text-red-600">
                  <span *ngIf="passwordInput.errors?.['required']">Password is required</span>
                  <span *ngIf="passwordInput.errors?.['minlength']">Password must be at least 8 characters</span>
                </div>
              </div>
            </div>

            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <input 
                  id="remember-me" 
                  name="remember-me" 
                  type="checkbox" 
                  [(ngModel)]="rememberMe"
                  class="h-3 w-3 sm:h-4 sm:w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                >
                <label for="remember-me" class="ml-2 block text-xs sm:text-sm text-gray-900">
                  Remember me
                </label>
              </div>

              <div class="text-xs sm:text-sm">
                <a routerLink="/forgot-password" class="font-medium text-red-600 hover:text-red-500">
                  Forgot password?
                </a>
              </div>
            </div>

            <div>
              <button 
                type="submit" 
                [disabled]="loginForm.invalid"
                class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-xs sm:text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 transition duration-300"
                [class.bg-red-600]="!loginForm.invalid"
                [class.hover:bg-red-700]="!loginForm.invalid"
                [class.focus:ring-red-500]="!loginForm.invalid"
                [class.bg-red-400]="loginForm.invalid"
                [class.cursor-not-allowed]="loginForm.invalid"
              >
                Sign in
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
    
    :host {
      display: block;
      height: 100vh;
      overflow: hidden;
    }

    /* Animation for the popup */
    .animate-fade-in {
      animation: fadeIn 0.3s ease-out forwards;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(20px) scale(0.95);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    /* Animation for slide down alert */
    .animate-slide-down {
      animation: slideDown 0.4s ease-out forwards;
    }

    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-100px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    /* Ensure popups are completely independent and above everything */
    .popup-overlay {
      position: fixed !important;
      top: 0 !important;
      left: 0 !important;
      width: 100vw !important;
      height: 100vh !important;
      z-index: 9999 !important;
      pointer-events: auto !important;
    }

    .popup-content {
      position: relative !important;
      z-index: 10000 !important;
      pointer-events: auto !important;
    }
  `]
})
export class LoginComponent {
  email = '';
  password = '';
  rememberMe = false;
  showSuccessPopup = false;
  showPassword = false;

  constructor(private router: Router, private http: HttpClient) {}


  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
    if (!this.email || !this.password) return;

    const payload = {
      email: this.email,
      password: this.password
    };

    this.http.post<any>('http://localhost:3000/auth/login', payload).subscribe({
      next: (res) => {
        console.log('Response:', res);

        if (res.id === 1) {
          this.alertMessage = 'Email not found. Please sign up.';
          this.showAlert = true;
        } else if (res.id === 2) {
          this.alertMessage = 'Incorrect password.';
          this.showAlert = true;
        } else if (res.id === 3) {
          // Expecting res.accessToken and res.refreshToken
          if (res.accessToken && res.refreshToken) {
            sessionStorage.setItem('accessToken', res.accessToken);
            localStorage.setItem('refreshToken', res.refreshToken);
            sessionStorage.setItem('role', res.role);
            sessionStorage.setItem('email', payload.email);
            this.showSuccessPopup = true;
          } else {
            this.alertMessage = 'Login failed: tokens missing.';
            this.showAlert = true;
          }
        } else {
          this.alertMessage = 'Unexpected response';
          this.showAlert = true;
        }
      },
      error: (err) => {
        console.error(err);
        this.alertMessage = 'Something went wrong. Please try again.';
        this.showAlert = true;
      }
    });
  }

  // Utility: Refresh access token using refresh token
  refreshAccessToken() {
    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) {
      this.alertMessage = 'Session expired. Please log in again.';
      this.showAlert = true;
      return;
    }
    this.http.post<any>('http://localhost:3000/auth/refresh-token', { refreshToken }).subscribe({
      next: (res) => {
        if (res.accessToken) {
          sessionStorage.setItem('accessToken', res.accessToken);
        } else {
          this.alertMessage = 'Failed to refresh session. Please log in again.';
          this.showAlert = true;
        }
      },
      error: (err) => {
        console.error(err);
        this.alertMessage = 'Session expired. Please log in again.';
        this.showAlert = true;
      }
    });
  }

  showAlert = false;
  alertMessage = '';
  goHome() {
    this.showAlert = false;
    this.router.navigate(['/']);
  }
  closePopup() {
    this.showSuccessPopup = false;
    const role = sessionStorage.getItem('role');
    if (role === 'admin') {
      this.router.navigate(['/admin']);
    } else {
      this.router.navigate(['/']);
    }
  }
}