import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

/**
 * Admin Login Component for Admin Panel Access
 * 
 * Provides secure admin authentication:
 * - Admin login form with email/password
 * - Authentication validation
 * - Redirect to admin dashboard on success
 * - Error handling and user feedback
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="admin-login-container">
      <div class="admin-login-card">
        <div class="admin-login-header">
          <h2><i class="fas fa-shield-alt"></i> Admin Portal Access</h2>
          <p>Enter your admin credentials to access the management panel</p>
        </div>
        
        <form (ngSubmit)="onSubmit()" #loginForm="ngForm" class="login-form">
          <div class="form-group">
            <label for="email">Email Address</label>
            <div class="input-group">
              <i class="fas fa-envelope"></i>
              <input 
                type="email" 
                id="email" 
                name="email" 
                [(ngModel)]="credentials.email" 
                required 
                email
                class="form-control"
                placeholder="admin&#64;grilli.com">
            </div>
          </div>
          
          <div class="form-group">
            <label for="password">Password</label>
            <div class="input-group">
              <i class="fas fa-lock"></i>
              <input 
                type="password" 
                id="password" 
                name="password" 
                [(ngModel)]="credentials.password" 
                required
                class="form-control"
                placeholder="Enter your password">
            </div>
          </div>
          
          <div class="form-group" *ngIf="errorMessage">
            <div class="error-message">
              <i class="fas fa-exclamation-triangle"></i>
              {{errorMessage}}
            </div>
          </div>
          
          <button 
            type="submit" 
            class="login-btn" 
            [disabled]="!loginForm.form.valid || isLoading">
            <span *ngIf="!isLoading">
              <i class="fas fa-sign-in-alt"></i>
              Access Admin Panel
            </span>
            <span *ngIf="isLoading">
              <i class="fas fa-spinner fa-spin"></i>
              Authenticating...
            </span>
          </button>
        </form>
        
        <div class="admin-login-footer">
          <button type="button" class="btn btn-link" (click)="goBack()">
            <i class="fas fa-arrow-left"></i> Back to Restaurant
          </button>
        </div>
        
        <div class="admin-info">
          <h4>Default Admin Credentials:</h4>
          <p><strong>Email:</strong> admin&#64;grilli.com</p>
          <p><strong>Password:</strong> admin123</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-login-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem;
    }

    .admin-login-card {
      background: white;
      border-radius: 20px;
      padding: 3rem;
      box-shadow: 0 20px 60px rgba(0,0,0,0.1);
      width: 100%;
      max-width: 450px;
      position: relative;
    }

    .admin-login-header {
      text-align: center;
      margin-bottom: 2rem;
    }

    .admin-login-header h2 {
      color: #333;
      font-size: 1.8rem;
      margin-bottom: 0.5rem;
      font-weight: 700;
    }

    .admin-login-header p {
      color: #666;
      font-size: 0.95rem;
      line-height: 1.4;
    }

    .login-form {
      margin-bottom: 2rem;
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 600;
      color: #333;
      font-size: 0.9rem;
    }

    .input-group {
      position: relative;
    }

    .input-group i {
      position: absolute;
      left: 1rem;
      top: 50%;
      transform: translateY(-50%);
      color: #666;
      font-size: 0.9rem;
    }

    .form-control {
      width: 100%;
      padding: 0.75rem 1rem 0.75rem 2.5rem;
      border: 2px solid #e9ecef;
      border-radius: 10px;
      font-size: 1rem;
      transition: all 0.3s ease;
      background: #f8f9fa;
    }

    .form-control:focus {
      outline: none;
      border-color: #667eea;
      background: white;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .form-control::placeholder {
      color: #adb5bd;
    }

    .error-message {
      background: #f8d7da;
      color: #721c24;
      padding: 0.75rem 1rem;
      border-radius: 8px;
      font-size: 0.9rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .login-btn {
      width: 100%;
      background: linear-gradient(45deg, #667eea, #764ba2);
      color: white;
      border: none;
      border-radius: 10px;
      padding: 1rem;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
    }

    .login-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
    }

    .login-btn:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }

    .admin-login-footer {
      text-align: center;
      margin-bottom: 2rem;
    }

    .btn-link {
      background: none;
      border: none;
      color: #667eea;
      cursor: pointer;
      font-size: 0.9rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin: 0 auto;
      transition: color 0.3s ease;
    }

    .btn-link:hover {
      color: #764ba2;
    }

    .admin-info {
      background: #f8f9fa;
      border-radius: 10px;
      padding: 1.5rem;
      border-left: 4px solid #667eea;
    }

    .admin-info h4 {
      margin: 0 0 1rem 0;
      color: #333;
      font-size: 1rem;
      font-weight: 600;
    }

    .admin-info p {
      margin: 0.5rem 0;
      color: #666;
      font-size: 0.9rem;
    }

    .admin-info strong {
      color: #333;
      font-weight: 600;
    }

    @media (max-width: 480px) {
      .admin-login-container {
        padding: 1rem;
      }
      
      .admin-login-card {
        padding: 2rem;
      }
      
      .admin-login-header h2 {
        font-size: 1.5rem;
      }
    }
  `]
})
export class AdminLoginComponent implements OnInit {
  credentials = {
    email: '',
    password: ''
  };
  
  isLoading = false;
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Check if user is already logged in as admin
    if (this.authService.isAuthenticated() && this.authService.isAdmin()) {
      this.router.navigate(['/admin/dashboard']);
    }
  }

  onSubmit(): void {
    if (this.isLoading) return;
    
    this.isLoading = true;
    this.errorMessage = '';
    
    console.log('AdminLoginComponent: Attempting admin login with:', this.credentials);
    console.log('AdminLoginComponent: API URL:', 'http://localhost:8080');
    
    this.authService.login(this.credentials).subscribe({
      next: (response) => {
        console.log('AdminLoginComponent: Login successful:', response);
        console.log('AdminLoginComponent: User role:', response.user?.role);
        
        // Check if the logged-in user is an admin
        if (response.user && response.user.role === 'ADMIN') {
          console.log('AdminLoginComponent: Admin user confirmed, redirecting to dashboard');
          this.router.navigate(['/admin/dashboard']);
        } else {
          console.log('AdminLoginComponent: User is not admin, role:', response.user?.role);
          this.errorMessage = 'Access denied. Admin privileges required.';
          this.authService.logout();
        }
        
        this.isLoading = false;
      },
      error: (error) => {
        console.error('AdminLoginComponent: Login failed:', error);
        console.error('AdminLoginComponent: Error details:', error.error);
        console.error('AdminLoginComponent: Error status:', error.status);
        
        this.errorMessage = 'Invalid credentials. Please check your email and password.';
        this.isLoading = false;
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}
