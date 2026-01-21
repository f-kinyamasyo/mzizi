import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../api/auth/auth.service';

@Component({
  selector: 'app-password-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './password-login.component.html',
  styleUrl: './password-login.component.css'
})
export class PasswordLoginComponent {
  username = signal('');
  password = signal('');
  termsAccepted = signal(false);
  passwordVisible = signal(false);
  activeTab = signal<'password' | 'otp'>('password');
  currentSlide = signal(0);
  isLoading = signal(false);
  errorMessage = signal('');

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  togglePasswordVisibility() {
    this.passwordVisible.update(val => !val);
  }

  onSubmit() {
    // Clear previous error
    this.errorMessage.set('');

    // Validate checkbox
    if (!this.termsAccepted()) {
      this.errorMessage.set('Please accept the terms & conditions to continue');
      return;
    }

    // Validate username and password
    if (!this.username().trim() || !this.password().trim()) {
      this.errorMessage.set('Please enter both username and password');
      return;
    }

    this.isLoading.set(true);

    const credentials = {
      username: this.username().trim(),
      password: this.password().trim()
    };

    this.authService.login(credentials).subscribe({
      next: (response) => {
        this.isLoading.set(false);
        console.log('Login successful:', response);
        console.log('User:', {
          name: response.staff_name,
          email: response.user_name,
          organization: response.organization_name,
          access_token: response.access_token
        });
        // Navigate to dashboard after successful login
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        this.isLoading.set(false);
        console.error('Login error:', error);
        this.errorMessage.set(
          error.error?.message || 'Login failed. Please check your credentials and try again.'
        );
      }
    });
  }

  nextSlide() {
    this.currentSlide.update(val => (val + 1) % 3);
  }

  prevSlide() {
    this.currentSlide.update(val => (val - 1 + 3) % 3);
  }
}
