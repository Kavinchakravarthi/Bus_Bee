import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent {
  showAlert = false;
  newPassword: string = '';
  confirmPassword: string = '';
  isLoading = false;
  errorMessage: string | null = null;
  passwordMismatch = false;
  passwordErrors: string[] = [];
  token: string = '';

  constructor(
    private router: Router,
    private http: HttpClient,
    private route: ActivatedRoute
  ) {
    // Get token from URL
    this.route.queryParams.subscribe(params => {
      this.token = params['token'] || '';
    });
  }

  validatePassword() {
    this.passwordErrors = [];
    
    // Check password length
    if (this.newPassword.length > 0 && this.newPassword.length < 8) {
      this.passwordErrors.push('Password must be at least 8 characters long');
    }
    
    // Check for uppercase letter
    if (!/[A-Z]/.test(this.newPassword)) {
      this.passwordErrors.push('Password must contain at least one uppercase letter');
    }
    
    // Check for lowercase letter
    if (!/[a-z]/.test(this.newPassword)) {
      this.passwordErrors.push('Password must contain at least one lowercase letter');
    }
    
    // Check for number
    if (!/[0-9]/.test(this.newPassword)) {
      this.passwordErrors.push('Password must contain at least one number');
    }
    
    // Check for special character
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(this.newPassword)) {
      this.passwordErrors.push('Password must contain at least one special character');
    }
    
    // Check if passwords match
    this.passwordMismatch = this.newPassword !== this.confirmPassword && 
                            this.confirmPassword.length > 0;
  }

  isFormValid(): boolean {
    return this.newPassword.length >= 8 && 
           !this.passwordMismatch && 
           this.passwordErrors.length === 0 &&
           this.confirmPassword.length > 0;
  }

  resetPassword(event: Event) {
    event.preventDefault();
    
    if (!this.isFormValid()) {
      return;
    }

    this.isLoading = true; 
    this.errorMessage = null;

    // Replace with your actual API endpoint
    const apiUrl = 'http://localhost:3000/auth/reset-password';
    
    this.http.post(apiUrl, { 
      token: this.token,
      newPassword: this.newPassword
    },{
    headers: { 'Content-Type': 'application/json' }
    })
      .pipe(
        catchError(error => {
          this.isLoading = false;
          this.errorMessage = error.error?.message || 'Failed to reset password. Please try again.';
          return of(null);
        })
      )
      .subscribe(response => {
        this.isLoading = false;
        if (response) {
          this.showAlert = true;
        }
      });
  }

  goToLogin() {
    this.showAlert = false;
    this.router.navigate(['/login']);
  }
}