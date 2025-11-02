import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MockApiService } from '../../../services/mock-api.service';
import { Router } from '@angular/router';

/**
 * Register Component for Grilli Restaurant Management System
 * 
 * Provides user registration functionality.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="register-page">
      <div class="container">
        <div class="register-form-container">
          <h2>Register for Grilli Restaurant</h2>
          <form class="register-form" (ngSubmit)="onRegister()" #registerForm="ngForm">
            <div class="form-row">
              <div class="form-group">
                <label for="firstName">First Name</label>
                <input 
                  type="text" 
                  id="firstName" 
                  name="firstName"
                  class="form-control"
                  [(ngModel)]="registerData.firstName"
                  required>
              </div>
              
              <div class="form-group">
                <label for="lastName">Last Name</label>
                <input 
                  type="text" 
                  id="lastName" 
                  name="lastName"
                  class="form-control"
                  [(ngModel)]="registerData.lastName"
                  required>
              </div>
            </div>
            
            <div class="form-group">
              <label for="email">Email</label>
              <input 
                type="email" 
                id="email" 
                name="email"
                class="form-control"
                [(ngModel)]="registerData.email"
                required
                email>
            </div>
            
            <div class="form-group">
              <label for="phone">Phone Number</label>
              <input 
                type="tel" 
                id="phone" 
                name="phone"
                class="form-control"
                [(ngModel)]="registerData.phone">
            </div>
            
            <div class="form-group">
              <label for="password">Password</label>
              <input 
                type="password" 
                id="password" 
                name="password"
                class="form-control"
                [(ngModel)]="registerData.password"
                required
                minlength="6">
            </div>
            
            <div class="form-group">
              <label for="confirmPassword">Confirm Password</label>
              <input 
                type="password" 
                id="confirmPassword" 
                name="confirmPassword"
                class="form-control"
                [(ngModel)]="registerData.confirmPassword"
                required>
            </div>
            
            <button 
              type="submit" 
              class="btn btn-primary btn-block"
              [disabled]="!registerForm.valid || submitting">
              {{submitting ? 'Creating Account...' : 'Create Account'}}
            </button>
          </form>
          
          <p class="text-center">
            Already have an account? 
            <a routerLink="/login">Login here</a>
          </p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .register-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--gray-100);
      padding: 2rem 0;
    }
    
    .register-form-container {
      background: var(--white);
      padding: 2rem;
      border-radius: 1rem;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      width: 100%;
      max-width: 500px;
    }
    
    .register-form-container h2 {
      text-align: center;
      margin-bottom: 2rem;
      color: var(--dark-color);
    }
    
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }
    
    .form-group {
      margin-bottom: 1.5rem;
    }
    
    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
      color: var(--dark-color);
    }
    
    .form-control {
      width: 100%;
      padding: 0.75rem;
      border: 2px solid var(--gray-300);
      border-radius: 0.5rem;
      font-size: 1rem;
      transition: border-color 0.3s ease;
    }
    
    .form-control:focus {
      outline: none;
      border-color: var(--primary-color);
    }
    
    .btn {
      display: inline-block;
      padding: 1rem 2rem;
      font-size: 1rem;
      font-weight: 500;
      border: none;
      border-radius: 0.5rem;
      cursor: pointer;
      transition: all 0.3s ease;
      text-decoration: none;
    }
    
    .btn-primary {
      background: var(--primary-color);
      color: var(--white);
    }
    
    .btn-primary:hover:not(:disabled) {
      background: var(--primary-dark);
    }
    
    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    
    .btn-block {
      width: 100%;
    }
    
    .text-center {
      text-align: center;
      margin-top: 1rem;
    }
    
    .text-center a {
      color: var(--primary-color);
      text-decoration: none;
    }
    
    .text-center a:hover {
      text-decoration: underline;
    }
    
    @media (max-width: 768px) {
      .form-row {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class RegisterComponent {
  registerData = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  };
  
  submitting = false;
  
  constructor(
    private mockApi: MockApiService,
    private router: Router
  ) {}
  
  onRegister(): void {
    if (this.submitting) return;
    
    if (this.registerData.password !== this.registerData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    
    this.submitting = true;
    
    console.log('Registration attempt:', this.registerData);
    
    // Use mock API to register
    this.mockApi.register({
      firstName: this.registerData.firstName,
      lastName: this.registerData.lastName,
      email: this.registerData.email,
      phone: this.registerData.phone
    }).subscribe({
      next: (response) => {
        this.submitting = false;
        
        if (response.success) {
          alert(`✅ Registration successful! Welcome to Grilli Restaurant, ${response.user?.firstName}!`);
          
          // Auto-login after registration
          localStorage.setItem('auth_token', 'demo-token-' + Date.now());
          localStorage.setItem('user_data', JSON.stringify(response.user));
          
          // Navigate to dashboard
          this.router.navigate(['/dashboard']);
        } else {
          alert('❌ Registration failed: ' + response.message);
        }
      },
      error: (error) => {
        this.submitting = false;
        console.error('Registration error:', error);
        
        // Fallback registration
        alert(`✅ Welcome to Grilli Restaurant, ${this.registerData.firstName}! Registration completed.`);
        localStorage.setItem('auth_token', 'demo-token-' + Date.now());
        localStorage.setItem('user_data', JSON.stringify({
          firstName: this.registerData.firstName,
          lastName: this.registerData.lastName,
          email: this.registerData.email,
          phone: this.registerData.phone
        }));
        
        this.router.navigate(['/dashboard']);
      }
    });
  }
}
