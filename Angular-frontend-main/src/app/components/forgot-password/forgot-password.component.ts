import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent {
  showAlert = false;
  email: string = '';
  isLoading = false;
  errorMessage: string | null = null;

  constructor(private router: Router, private http: HttpClient) {}

  sendResetLink(event: Event) {
    event.preventDefault(); // Prevent default form submission
    
    if (!this.email) {
      this.errorMessage = 'Please enter your email address';
      return;
    }

    this.isLoading = true;
    this.errorMessage = null;

    // Replace with your actual API endpoint
    const apiUrl = 'http://localhost:3000/auth/forgot-password';
    
    this.http.post(apiUrl, { email: this.email })
      .pipe(
        catchError(error => {
          this.isLoading = false;
          this.errorMessage = error.error?.message || 'Failed to send reset link. Please try again.';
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

  goHome() {
    this.showAlert = false;
    this.router.navigate(['/']);
  }
}