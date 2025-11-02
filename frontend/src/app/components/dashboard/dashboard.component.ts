import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

/**
 * Dashboard Component for Grilli Restaurant Management System
 * 
 * Provides user dashboard functionality.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="dashboard-page">
      <div class="container">
        <h1>User Dashboard</h1>
        <div class="dashboard-grid">
          <div class="dashboard-card">
            <h3>My Orders</h3>
            <p>View your order history and track current orders.</p>
            <a routerLink="/orders" class="btn btn-primary">View Orders</a>
          </div>
          
          <div class="dashboard-card">
            <h3>My Reservations</h3>
            <p>Manage your table reservations.</p>
            <a routerLink="/reservations" class="btn btn-primary">View Reservations</a>
          </div>
          
          <div class="dashboard-card">
            <h3>My Profile</h3>
            <p>Update your personal information.</p>
            <a routerLink="/profile" class="btn btn-primary">Edit Profile</a>
          </div>
          
          <div class="dashboard-card">
            <h3>Shopping Cart</h3>
            <p>Review items in your cart.</p>
            <a routerLink="/cart" class="btn btn-primary">View Cart</a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-page {
      min-height: 100vh;
      padding: 2rem 0;
      background: var(--gray-100);
    }
    
    .dashboard-page h1 {
      text-align: center;
      margin-bottom: 3rem;
      color: var(--dark-color);
    }
    
    .dashboard-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }
    
    .dashboard-card {
      background: var(--white);
      padding: 2rem;
      border-radius: 1rem;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      text-align: center;
    }
    
    .dashboard-card h3 {
      margin-bottom: 1rem;
      color: var(--dark-color);
    }
    
    .dashboard-card p {
      color: var(--gray-600);
      margin-bottom: 1.5rem;
    }
    
    .btn {
      display: inline-block;
      padding: 0.75rem 1.5rem;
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
    
    .btn-primary:hover {
      background: var(--primary-dark);
    }
  `]
})
export class DashboardComponent {
}
