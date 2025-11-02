import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MockApiService } from '../../../services/mock-api.service';
import { Router } from '@angular/router';

/**
 * Login Component for Grilli Restaurant Management System
 * 
 * Provides user authentication functionality.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="login-page">
      <div class="container">
        <div class="login-form-container">
          <h2>Login to Grilli Restaurant</h2>
          <form class="login-form" (ngSubmit)="onLogin()" #loginForm="ngForm">
            <div class="form-group">
              <label for="email">Email</label>
              <input 
                type="email" 
                id="email" 
                name="email"
                class="form-control"
                [(ngModel)]="loginData.email"
                required
                email>
            </div>
            
            <div class="form-group">
              <label for="password">Password</label>
              <input 
                type="password" 
                id="password" 
                name="password"
                class="form-control"
                [(ngModel)]="loginData.password"
                required>
            </div>
            
            <button 
              type="submit" 
              class="btn btn-primary btn-block"
              [disabled]="!loginForm.valid || submitting">
              {{submitting ? 'Logging in...' : 'Login'}}
            </button>
          </form>
          
          <p class="text-center">
            Don't have an account? 
            <a routerLink="/register">Register here</a>
          </p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--gray-100);
    }
    
    .login-form-container {
      background: var(--white);
      padding: 2rem;
      border-radius: 1rem;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      width: 100%;
      max-width: 400px;
    }
    
    .login-form-container h2 {
      text-align: center;
      margin-bottom: 2rem;
      color: var(--dark-color);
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
  `]
})
export class LoginComponent {
  loginData = {
    email: '',
    password: ''
  };
  
  submitting = false;
  
  constructor(
    private mockApi: MockApiService,
    private router: Router
  ) {}
  
  onLogin(): void {
    if (this.submitting) return;
    
    this.submitting = true;
    console.log('Login attempt:', this.loginData);
    
    // Try mock API login
    this.mockApi.login(this.loginData).subscribe({
      next: (response) => {
        this.submitting = false;
        
        if (response.success) {
          // Store token in localStorage
          localStorage.setItem('auth_token', response.token);
          localStorage.setItem('user_data', JSON.stringify(response.user || {
            email: this.loginData.email,
            firstName: 'User',
            lastName: 'Name'
          }));
          
          // Show success message
          alert(`✅ Login successful! Welcome, ${response.user?.firstName || 'User'}!`);
          
          // Navigate to dashboard or home
          this.router.navigate(['/dashboard']);
        } else {
          alert('❌ Login failed: ' + (response.message || 'Invalid credentials'));
        }
      },
      error: (error) => {
        this.submitting = false;
        console.error('Login error:', error);
        
        // Simple password check for demo
        if (this.loginData.password === 'password123') {
          localStorage.setItem('auth_token', 'demo-token-' + Date.now());
          localStorage.setItem('user_data', JSON.stringify({
            email: this.loginData.email,
            firstName: this.loginData.email.split('@')[0],
            lastName: 'User'
          }));
          
          alert('✅ Login successful! Welcome to Grilli Restaurant!');
          this.router.navigate(['/dashboard']);
        } else {
          alert('❌ Login failed! Try email: any@example.com, password: password123');
        }
      }
    });
  }
}
