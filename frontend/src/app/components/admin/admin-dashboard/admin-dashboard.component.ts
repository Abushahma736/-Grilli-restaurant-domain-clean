import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../../../services/api.service';

/**
 * Admin Dashboard Component for Grilli Restaurant Management System
 * 
 * Provides comprehensive overview of restaurant operations including:
 * - Order statistics and management
 * - Reservation tracking
 * - Menu management
 * - User management
 * - Real-time data from database
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="admin-dashboard">
      <div class="container">
        <!-- Page Header -->
        <div class="page-header">
          <h1><i class="fas fa-tachometer-alt"></i> Admin Dashboard</h1>
          <p>Welcome to Grilli Restaurant Management System</p>
        </div>

        <!-- Statistics Cards -->
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon">
              <i class="fas fa-shopping-cart"></i>
            </div>
            <div class="stat-content">
              <h3>{{statistics.totalOrders || 0}}</h3>
              <p>Total Orders</p>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon pending">
              <i class="fas fa-clock"></i>
            </div>
            <div class="stat-content">
              <h3>{{statistics.pendingOrders || 0}}</h3>
              <p>Pending Orders</p>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon preparing">
              <i class="fas fa-utensils"></i>
            </div>
            <div class="stat-content">
              <h3>{{statistics.preparingOrders || 0}}</h3>
              <p>Preparing</p>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon completed">
              <i class="fas fa-check-circle"></i>
            </div>
            <div class="stat-content">
              <h3>{{statistics.completedOrders || 0}}</h3>
              <p>Completed</p>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon reservations">
              <i class="fas fa-calendar-alt"></i>
            </div>
            <div class="stat-content">
              <h3>{{statistics.totalReservations || 0}}</h3>
              <p>Reservations</p>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon users">
              <i class="fas fa-users"></i>
            </div>
            <div class="stat-content">
              <h3>{{statistics.totalUsers || 0}}</h3>
              <p>Total Users</p>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="quick-actions">
          <h2>Quick Actions</h2>
          <div class="action-buttons">
            <button class="action-btn" routerLink="/admin/orders">
              <i class="fas fa-shopping-cart"></i>
              <span>Manage Orders</span>
            </button>
            <button class="action-btn" routerLink="/admin/reservations">
              <i class="fas fa-calendar-alt"></i>
              <span>Manage Reservations</span>
            </button>
            <button class="action-btn" routerLink="/admin/menu">
              <i class="fas fa-utensils"></i>
              <span>Manage Menu</span>
            </button>
            <button class="action-btn" routerLink="/admin/users">
              <i class="fas fa-users"></i>
              <span>Manage Users</span>
            </button>
          </div>
        </div>

        <!-- Recent Orders -->
        <div class="recent-section">
          <h2>Recent Orders</h2>
          <div class="orders-table" *ngIf="recentOrders.length > 0; else noOrders">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let order of recentOrders">
                  <td>#{{order.id}}</td>
                  <td>{{order.customerName}}</td>
                  <td>{{order.totalAmount}}</td>
              <td>
                    <span class="status-badge" [ngClass]="getStatusClass(order.status)">
                      {{ getStatusDisplay(order.status) }}
                    </span>
                  </td>
                  <td>{{formatDate(order.createdAt)}}</td>
                  <td>
                    <button class="btn-sm btn-primary" (click)="viewOrder(order)">
                      <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-sm btn-success" (click)="confirmOrder(order)" 
                            *ngIf="order.status === 'PENDING'">
                      <i class="fas fa-check"></i>
                    </button>
                    <button class="btn-sm btn-danger" (click)="cancelOrder(order)"
                            *ngIf="order.status === 'PENDING'">
                      <i class="fas fa-times"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <ng-template #noOrders>
            <div class="no-data">
              <i class="fas fa-shopping-cart"></i>
              <p>No recent orders found</p>
            </div>
          </ng-template>
        </div>

        <!-- Recent Reservations -->
        <div class="recent-section">
          <h2>Recent Reservations</h2>
          <div class="reservations-table" *ngIf="recentReservations.length > 0; else noReservations">
            <table>
              <thead>
                <tr>
                  <th>Reservation ID</th>
                  <th>Customer</th>
                  <th>Party Size</th>
                  <th>Date & Time</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let reservation of recentReservations">
                  <td>#{{reservation.id}}</td>
                  <td>{{reservation.contactName}}</td>
                  <td>{{reservation.partySize}}</td>
                  <td>{{formatDateTime(reservation.reservationDate)}}</td>
                  <td>
                    <span class="status-badge" [ngClass]="getReservationStatusClass(reservation.status)">
                      {{reservation.status}}
                    </span>
                  </td>
                  <td>
                    <button class="btn-sm btn-primary" (click)="viewReservation(reservation)">
                      <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-sm btn-success" (click)="confirmReservation(reservation)"
                            *ngIf="reservation.status === 'PENDING'">
                      <i class="fas fa-check"></i>
                    </button>
                    <button class="btn-sm btn-danger" (click)="cancelReservation(reservation)"
                            *ngIf="reservation.status === 'PENDING'">
                      <i class="fas fa-times"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <ng-template #noReservations>
            <div class="no-data">
              <i class="fas fa-calendar-alt"></i>
              <p>No recent reservations found</p>
            </div>
          </ng-template>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-dashboard {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 2rem 0;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
    }

    .page-header {
      text-align: center;
      margin-bottom: 3rem;
      color: white;
    }

    .page-header h1 {
      font-size: 2.5rem;
      margin-bottom: 0.5rem;
      font-weight: 700;
    }

    .page-header p {
      font-size: 1.1rem;
      opacity: 0.9;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
      margin-bottom: 3rem;
    }

    .stat-card {
      background: white;
      border-radius: 15px;
      padding: 1.5rem;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
      display: flex;
      align-items: center;
      transition: transform 0.3s ease;
    }

    .stat-card:hover {
      transform: translateY(-5px);
    }

    .stat-icon {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 1rem;
      font-size: 1.5rem;
      color: white;
    }

    .stat-icon {
      background: linear-gradient(45deg, #667eea, #764ba2);
    }

    .stat-icon.pending {
      background: linear-gradient(45deg, #f093fb, #f5576c);
    }

    .stat-icon.preparing {
      background: linear-gradient(45deg, #4facfe, #00f2fe);
    }

    .stat-icon.completed {
      background: linear-gradient(45deg, #43e97b, #38f9d7);
    }

    .stat-icon.reservations {
      background: linear-gradient(45deg, #fa709a, #fee140);
    }

    .stat-icon.users {
      background: linear-gradient(45deg, #a8edea, #fed6e3);
    }

    .stat-content h3 {
      font-size: 2rem;
      font-weight: 700;
      margin: 0;
      color: #333;
    }

    .stat-content p {
      margin: 0;
      color: #666;
      font-size: 0.9rem;
    }

    .quick-actions {
      background: white;
      border-radius: 15px;
      padding: 2rem;
      margin-bottom: 3rem;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }

    .quick-actions h2 {
      margin-bottom: 1.5rem;
      color: #333;
      font-size: 1.5rem;
    }

    .action-buttons {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
    }

    .action-btn {
      background: linear-gradient(45deg, #667eea, #764ba2);
      color: white;
      border: none;
      border-radius: 10px;
      padding: 1rem;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.9rem;
      font-weight: 500;
    }

    .action-btn:hover {
      transform: translateY(-3px);
      box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
    }

    .action-btn i {
      font-size: 1.5rem;
    }

    .recent-section {
      background: white;
      border-radius: 15px;
      padding: 2rem;
      margin-bottom: 2rem;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }

    .recent-section h2 {
      margin-bottom: 1.5rem;
      color: #333;
      font-size: 1.5rem;
    }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    th, td {
      padding: 1rem;
      text-align: left;
      border-bottom: 1px solid #eee;
    }

    th {
      background: #f8f9fa;
      font-weight: 600;
      color: #333;
    }

    .status-badge {
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 500;
      text-transform: uppercase;
    }

    .status-badge.pending {
      background: #fff3cd;
      color: #856404;
    }

    .status-badge.preparing {
      background: #cce5ff;
      color: #004085;
    }

    .status-badge.completed {
      background: #d4edda;
      color: #155724;
    }

    .status-badge.cancelled {
      background: #f8d7da;
      color: #721c24;
    }

    .btn-sm {
      padding: 0.25rem 0.5rem;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      margin-right: 0.25rem;
      font-size: 0.8rem;
    }

    .btn-primary {
      background: #007bff;
      color: white;
    }

    .btn-success {
      background: #28a745;
      color: white;
    }

    .btn-danger {
      background: #dc3545;
      color: white;
    }

    .no-data {
      text-align: center;
      padding: 3rem;
      color: #666;
    }

    .no-data i {
      font-size: 3rem;
      margin-bottom: 1rem;
      opacity: 0.5;
    }

    @media (max-width: 768px) {
      .stats-grid {
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      }
      
      .action-buttons {
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      }
      
      table {
        font-size: 0.8rem;
      }
      
      th, td {
        padding: 0.5rem;
      }
    }
  `]
})
export class AdminDashboardComponent implements OnInit {
  statistics = {
    totalOrders: 0,
    pendingOrders: 0,
    preparingOrders: 0,
    completedOrders: 0,
    totalReservations: 0,
    totalUsers: 0
  };

  recentOrders: any[] = [];
  recentReservations: any[] = [];

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.loadStatistics();
    this.loadRecentOrders();
    this.loadRecentReservations();
  }

  loadStatistics(): void {
    // Load order statistics
    this.apiService.getOrders().subscribe({
      next: (orders: any[]) => {
        this.statistics.totalOrders = orders.length;
        this.statistics.pendingOrders = orders.filter((o: any) => o.status === 'PENDING').length;
        this.statistics.preparingOrders = orders.filter((o: any) => o.status === 'PREPARING').length;
        this.statistics.completedOrders = orders.filter((o: any) => o.status === 'DELIVERED').length;
      },
      error: (error: any) => console.error('Error loading order statistics:', error)
    });

    // Load reservation statistics
    this.apiService.getReservations().subscribe({
      next: (reservations: any[]) => {
        this.statistics.totalReservations = reservations.length;
      },
      error: (error: any) => console.error('Error loading reservation statistics:', error)
    });

    // Load user statistics
    this.apiService.getUsers().subscribe({
      next: (users: any[]) => {
        this.statistics.totalUsers = users.length;
      },
      error: (error: any) => console.error('Error loading user statistics:', error)
    });
  }

  loadRecentOrders(): void {
    this.apiService.getOrders().subscribe({
      next: (orders: any[]) => {
        this.recentOrders = orders.slice(0, 5).reverse();
      },
      error: (error: any) => console.error('Error loading recent orders:', error)
    });
  }

  loadRecentReservations(): void {
    this.apiService.getReservations().subscribe({
      next: (reservations: any[]) => {
        this.recentReservations = reservations.slice(0, 5).reverse();
      },
      error: (error: any) => console.error('Error loading recent reservations:', error)
    });
  }

  getStatusClass(status: string): string {
    const cls = status === 'DELIVERED' ? 'completed' : status.toLowerCase();
    return cls;
  }

  getStatusDisplay(status: string): string {
    return status === 'DELIVERED' ? 'COMPLETED' : status;
  }

  getReservationStatusClass(status: string): string {
    return status.toLowerCase();
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString();
  }

  formatDateTime(dateString: string): string {
    return new Date(dateString).toLocaleString();
  }

  viewOrder(order: any): void {
    this.router.navigate(['/admin/orders'], { queryParams: { orderId: order.id } });
  }

  confirmOrder(order: any): void {
    this.apiService.updateOrderStatus(order.id, 'PREPARING').subscribe({
      next: () => {
        this.loadDashboardData();
        alert('Order confirmed successfully!');
      },
      error: (error) => {
        console.error('Error confirming order:', error);
        alert('Error confirming order');
      }
    });
  }

  cancelOrder(order: any): void {
    if (confirm('Are you sure you want to cancel this order?')) {
      this.apiService.updateOrderStatus(order.id, 'CANCELLED').subscribe({
        next: () => {
          this.loadDashboardData();
          alert('Order cancelled successfully!');
        },
        error: (error) => {
          console.error('Error cancelling order:', error);
          alert('Error cancelling order');
        }
      });
    }
  }

  viewReservation(reservation: any): void {
    this.router.navigate(['/admin/reservations'], { queryParams: { reservationId: reservation.id } });
  }

  confirmReservation(reservation: any): void {
    this.apiService.updateReservationStatus(reservation.id, 'CONFIRMED').subscribe({
      next: () => {
        this.loadDashboardData();
        alert('Reservation confirmed successfully!');
      },
      error: (error) => {
        console.error('Error confirming reservation:', error);
        alert('Error confirming reservation');
      }
    });
  }

  cancelReservation(reservation: any): void {
    if (confirm('Are you sure you want to cancel this reservation?')) {
      this.apiService.updateReservationStatus(reservation.id, 'CANCELLED').subscribe({
        next: () => {
          this.loadDashboardData();
          alert('Reservation cancelled successfully!');
        },
        error: (error) => {
          console.error('Error cancelling reservation:', error);
          alert('Error cancelling reservation');
        }
      });
    }
  }
}
