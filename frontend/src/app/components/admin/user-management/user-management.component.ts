import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../services/api.service';

/**
 * User Management Component for Admin Panel
 * 
 * Provides comprehensive user management functionality:
 * - View all users with filtering and search
 * - View user details and order history
 * - Manage user status (active/inactive)
 * - View user statistics
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="user-management">
      <div class="container">
        <!-- Page Header -->
        <div class="page-header">
          <h1><i class="fas fa-users"></i> User Management</h1>
          <p>Manage all restaurant users and their accounts</p>
        </div>

        <!-- User Statistics -->
        <div class="stats-section">
          <div class="stat-card">
            <div class="stat-icon">
              <i class="fas fa-users"></i>
            </div>
            <div class="stat-content">
              <h3>{{statistics.totalUsers}}</h3>
              <p>Total Users</p>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon active">
              <i class="fas fa-user-check"></i>
            </div>
            <div class="stat-content">
              <h3>{{statistics.activeUsers}}</h3>
              <p>Active Users</p>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon inactive">
              <i class="fas fa-user-times"></i>
            </div>
            <div class="stat-content">
              <h3>{{statistics.inactiveUsers}}</h3>
              <p>Inactive Users</p>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon admin">
              <i class="fas fa-user-shield"></i>
            </div>
            <div class="stat-content">
              <h3>{{statistics.adminUsers}}</h3>
              <p>Admin Users</p>
            </div>
          </div>
        </div>

        <!-- Filters and Search -->
        <div class="filters-section">
          <div class="search-box">
            <i class="fas fa-search"></i>
            <input type="text" placeholder="Search by name, email, or phone..." 
                   [(ngModel)]="searchTerm" (input)="filterUsers()">
          </div>
          
          <div class="filter-row">
            <div class="filter-group">
              <label>Filter by Status:</label>
              <select [(ngModel)]="selectedStatus" (change)="filterUsers()">
                <option value="ALL">All Users</option>
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
              </select>
            </div>
            
            <div class="filter-group">
              <label>Filter by Role:</label>
              <select [(ngModel)]="selectedRole" (change)="filterUsers()">
                <option value="ALL">All Roles</option>
                <option value="USER">Regular Users</option>
                <option value="ADMIN">Admin Users</option>
              </select>
            </div>
            
            <div class="filter-group">
              <button class="btn btn-secondary" (click)="clearFilters()">
                <i class="fas fa-times"></i> Clear Filters
              </button>
            </div>
          </div>
        </div>

        <!-- Users Table -->
        <div class="users-section">
          <div class="users-table" *ngIf="filteredUsers.length > 0; else noUsers">
            <table>
              <thead>
                <tr>
                  <th>User ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let user of filteredUsers">
                  <td>#{{user.id}}</td>
                  <td>{{user.firstName}} {{user.lastName}}</td>
                  <td>{{user.email}}</td>
                  <td>{{user.phone || 'N/A'}}</td>
                  <td>
                    <span class="role-badge" [ngClass]="getRoleClass(user.role)">
                      {{user.role}}
                    </span>
                  </td>
                  <td>
                    <span class="status-badge" [ngClass]="getStatusClass(user.isActive)">
                      {{user.isActive ? 'Active' : 'Inactive'}}
                    </span>
                  </td>
                  <td>{{formatDate(user.createdAt)}}</td>
                  <td>
                    <button class="btn-sm btn-primary" (click)="viewUserDetails(user)">
                      <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-sm btn-warning" (click)="toggleUserStatus(user)">
                      <i class="fas fa-toggle-on" *ngIf="user.isActive"></i>
                      <i class="fas fa-toggle-off" *ngIf="!user.isActive"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <ng-template #noUsers>
            <div class="no-data">
              <i class="fas fa-users"></i>
              <p>No users found</p>
            </div>
          </ng-template>
        </div>

        <!-- User Details Modal -->
        <div class="modal" *ngIf="selectedUser" (click)="closeUserDetails()">
          <div class="modal-content" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h2>User Details #{{selectedUser.id}}</h2>
              <button class="close-btn" (click)="closeUserDetails()">
                <i class="fas fa-times"></i>
              </button>
            </div>
            
            <div class="modal-body">
              <div class="user-info">
                <div class="info-row">
                  <label>Name:</label>
                  <span>{{selectedUser.firstName}} {{selectedUser.lastName}}</span>
                </div>
                <div class="info-row">
                  <label>Email:</label>
                  <span>{{selectedUser.email}}</span>
                </div>
                <div class="info-row">
                  <label>Phone:</label>
                  <span>{{selectedUser.phone || 'Not provided'}}</span>
                </div>
                <div class="info-row">
                  <label>Address:</label>
                  <span>{{selectedUser.address || 'Not provided'}}</span>
                </div>
                <div class="info-row">
                  <label>Role:</label>
                  <span class="role-badge" [ngClass]="getRoleClass(selectedUser.role)">
                    {{selectedUser.role}}
                  </span>
                </div>
                <div class="info-row">
                  <label>Status:</label>
                  <span class="status-badge" [ngClass]="getStatusClass(selectedUser.isActive)">
                    {{selectedUser.isActive ? 'Active' : 'Inactive'}}
                  </span>
                </div>
                <div class="info-row">
                  <label>Joined:</label>
                  <span>{{formatDateTime(selectedUser.createdAt)}}</span>
                </div>
                <div class="info-row">
                  <label>Last Updated:</label>
                  <span>{{formatDateTime(selectedUser.updatedAt)}}</span>
                </div>
              </div>

              <!-- User Statistics -->
              <div class="user-stats">
                <h3>User Statistics</h3>
                <div class="stats-grid">
                  <div class="stat-item">
                    <span class="stat-label">Total Orders:</span>
                    <span class="stat-value">{{userStats.totalOrders}}</span>
                  </div>
                  <div class="stat-item">
                    <span class="stat-label">Total Reservations:</span>
                    <span class="stat-value">{{userStats.totalReservations}}</span>
                  </div>
                  <div class="stat-item">
                    <span class="stat-label">Total Spent:</span>
                    <span class="stat-value">{{userStats.totalSpent}}</span>
                  </div>
                </div>
              </div>

              <!-- Recent Orders -->
              <div class="recent-orders" *ngIf="userOrders.length > 0">
                <h3>Recent Orders</h3>
                <div class="orders-list">
                  <div class="order-item" *ngFor="let order of userOrders.slice(0, 5)">
                    <div class="order-info">
                      <span class="order-id">#{{order.id}}</span>
                      <span class="order-date">{{formatDate(order.createdAt)}}</span>
                    </div>
                    <div class="order-details">
                      <span class="order-status" [ngClass]="getOrderStatusClass(order.status)">
                        {{order.status}}
                      </span>
                      <span class="order-total">{{order.totalAmount}}</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Recent Reservations -->
              <div class="recent-reservations" *ngIf="userReservations.length > 0">
                <h3>Recent Reservations</h3>
                <div class="reservations-list">
                  <div class="reservation-item" *ngFor="let reservation of userReservations.slice(0, 5)">
                    <div class="reservation-info">
                      <span class="reservation-id">#{{reservation.id}}</span>
                      <span class="reservation-date">{{formatDate(reservation.reservationDate)}}</span>
                    </div>
                    <div class="reservation-details">
                      <span class="reservation-status" [ngClass]="getReservationStatusClass(reservation.status)">
                        {{reservation.status}}
                      </span>
                      <span class="reservation-party">{{reservation.partySize}} people</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="user-actions" *ngIf="selectedUser.role !== 'ADMIN'">
                <h3>User Actions</h3>
                <div class="action-buttons">
                  <button class="btn btn-warning" (click)="toggleUserStatus(selectedUser)">
                    <i class="fas fa-toggle-on" *ngIf="selectedUser.isActive"></i>
                    <i class="fas fa-toggle-off" *ngIf="!selectedUser.isActive"></i>
                    {{selectedUser.isActive ? 'Deactivate User' : 'Activate User'}}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .user-management {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 2rem 0;
    }

    .container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 1rem;
    }

    .page-header {
      text-align: center;
      margin-bottom: 2rem;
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

    .stats-section {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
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
      background: linear-gradient(45deg, #667eea, #764ba2);
    }

    .stat-icon.active {
      background: linear-gradient(45deg, #43e97b, #38f9d7);
    }

    .stat-icon.inactive {
      background: linear-gradient(45deg, #f093fb, #f5576c);
    }

    .stat-icon.admin {
      background: linear-gradient(45deg, #fa709a, #fee140);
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

    .filters-section {
      background: white;
      border-radius: 15px;
      padding: 1.5rem;
      margin-bottom: 2rem;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }

    .search-box {
      position: relative;
      margin-bottom: 1rem;
    }

    .search-box i {
      position: absolute;
      left: 1rem;
      top: 50%;
      transform: translateY(-50%);
      color: #666;
    }

    .search-box input {
      width: 100%;
      padding: 0.75rem 1rem 0.75rem 2.5rem;
      border: 2px solid #e9ecef;
      border-radius: 10px;
      font-size: 1rem;
      transition: border-color 0.3s ease;
    }

    .search-box input:focus {
      outline: none;
      border-color: #667eea;
    }

    .filter-row {
      display: grid;
      grid-template-columns: 1fr 1fr auto;
      gap: 1rem;
      align-items: end;
    }

    .filter-group {
      display: flex;
      flex-direction: column;
    }

    .filter-group label {
      margin-bottom: 0.5rem;
      font-weight: 600;
      color: #333;
    }

    .filter-group select {
      padding: 0.75rem;
      border: 2px solid #e9ecef;
      border-radius: 8px;
      font-size: 1rem;
      transition: border-color 0.3s ease;
    }

    .filter-group select:focus {
      outline: none;
      border-color: #667eea;
    }

    .users-section {
      background: white;
      border-radius: 15px;
      padding: 1.5rem;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }

    .users-table {
      overflow-x: auto;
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

    .role-badge {
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 500;
      text-transform: uppercase;
    }

    .role-badge.user {
      background: #cce5ff;
      color: #004085;
    }

    .role-badge.admin {
      background: #d4edda;
      color: #155724;
    }

    .status-badge {
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 500;
      text-transform: uppercase;
    }

    .status-badge.active {
      background: #d4edda;
      color: #155724;
    }

    .status-badge.inactive {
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

    .btn-warning {
      background: #ffc107;
      color: #212529;
    }

    .btn-secondary {
      background: #6c757d;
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

    .modal {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    }

    .modal-content {
      background: white;
      border-radius: 15px;
      max-width: 800px;
      width: 90%;
      max-height: 80vh;
      overflow-y: auto;
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.5rem;
      border-bottom: 1px solid #eee;
    }

    .modal-header h2 {
      margin: 0;
      color: #333;
    }

    .close-btn {
      background: none;
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
      color: #666;
    }

    .modal-body {
      padding: 1.5rem;
    }

    .user-info {
      margin-bottom: 2rem;
    }

    .info-row {
      display: flex;
      margin-bottom: 1rem;
    }

    .info-row label {
      font-weight: 600;
      width: 150px;
      color: #333;
    }

    .info-row span {
      color: #666;
      flex: 1;
    }

    .user-stats {
      margin-bottom: 2rem;
    }

    .user-stats h3 {
      margin-bottom: 1rem;
      color: #333;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 1rem;
    }

    .stat-item {
      background: #f8f9fa;
      padding: 1rem;
      border-radius: 8px;
      text-align: center;
    }

    .stat-label {
      display: block;
      font-size: 0.8rem;
      color: #666;
      margin-bottom: 0.5rem;
    }

    .stat-value {
      display: block;
      font-size: 1.2rem;
      font-weight: 700;
      color: #333;
    }

    .recent-orders,
    .recent-reservations {
      margin-bottom: 2rem;
    }

    .recent-orders h3,
    .recent-reservations h3 {
      margin-bottom: 1rem;
      color: #333;
    }

    .orders-list,
    .reservations-list {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .order-item,
    .reservation-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.75rem;
      background: #f8f9fa;
      border-radius: 8px;
    }

    .order-info,
    .reservation-info {
      display: flex;
      flex-direction: column;
    }

    .order-id,
    .reservation-id {
      font-weight: 600;
      color: #333;
    }

    .order-date,
    .reservation-date {
      font-size: 0.8rem;
      color: #666;
    }

    .order-details,
    .reservation-details {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
    }

    .order-status,
    .reservation-status {
      padding: 0.25rem 0.5rem;
      border-radius: 15px;
      font-size: 0.7rem;
      font-weight: 500;
      text-transform: uppercase;
      margin-bottom: 0.25rem;
    }

    .order-status.pending,
    .reservation-status.pending {
      background: #fff3cd;
      color: #856404;
    }

    .order-status.preparing,
    .reservation-status.confirmed {
      background: #cce5ff;
      color: #004085;
    }

    .order-status.completed,
    .reservation-status.completed {
      background: #d4edda;
      color: #155724;
    }

    .order-status.cancelled,
    .reservation-status.cancelled {
      background: #f8d7da;
      color: #721c24;
    }

    .order-total,
    .reservation-party {
      font-weight: 600;
      color: #333;
    }

    .user-actions h3 {
      margin-bottom: 1rem;
      color: #333;
    }

    .action-buttons {
      display: flex;
      gap: 1rem;
    }

    .btn {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-size: 0.9rem;
      font-weight: 500;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    }

    @media (max-width: 768px) {
      .stats-section {
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      }
      
      .filter-row {
        grid-template-columns: 1fr;
      }
      
      table {
        font-size: 0.8rem;
      }
      
      th, td {
        padding: 0.5rem;
      }
      
      .action-buttons {
        flex-direction: column;
      }
      
      .info-row {
        flex-direction: column;
      }
      
      .info-row label {
        width: auto;
        margin-bottom: 0.25rem;
      }
      
      .stats-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class UserManagementComponent implements OnInit {
  users: any[] = [];
  filteredUsers: any[] = [];
  selectedUser: any = null;
  searchTerm: string = '';
  selectedStatus: string = 'ALL';
  selectedRole: string = 'ALL';
  
  statistics = {
    totalUsers: 0,
    activeUsers: 0,
    inactiveUsers: 0,
    adminUsers: 0
  };

  userStats = {
    totalOrders: 0,
    totalReservations: 0,
    totalSpent: 0
  };

  userOrders: any[] = [];
  userReservations: any[] = [];

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.apiService.getUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.filteredUsers = users;
        this.calculateStatistics();
      },
      error: (error) => {
        console.error('Error loading users:', error);
        alert('Error loading users');
      }
    });
  }

  calculateStatistics(): void {
    this.statistics.totalUsers = this.users.length;
    this.statistics.activeUsers = this.users.filter(user => user.isActive).length;
    this.statistics.inactiveUsers = this.users.filter(user => !user.isActive).length;
    this.statistics.adminUsers = this.users.filter(user => user.role === 'ADMIN').length;
  }

  filterUsers(): void {
    let filtered = this.users;

    // Filter by search term
    if (this.searchTerm) {
      filtered = filtered.filter(user => 
        user.firstName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.lastName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        (user.phone && user.phone.includes(this.searchTerm))
      );
    }

    // Filter by status
    if (this.selectedStatus !== 'ALL') {
      const isActive = this.selectedStatus === 'ACTIVE';
      filtered = filtered.filter(user => user.isActive === isActive);
    }

    // Filter by role
    if (this.selectedRole !== 'ALL') {
      filtered = filtered.filter(user => user.role === this.selectedRole);
    }

    this.filteredUsers = filtered;
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedStatus = 'ALL';
    this.selectedRole = 'ALL';
    this.filteredUsers = this.users;
  }

  getRoleClass(role: string): string {
    return role.toLowerCase();
  }

  getStatusClass(isActive: boolean): string {
    return isActive ? 'active' : 'inactive';
  }

  getOrderStatusClass(status: string): string {
    return status.toLowerCase();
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

  viewUserDetails(user: any): void {
    this.selectedUser = user;
    this.loadUserStats(user);
  }

  closeUserDetails(): void {
    this.selectedUser = null;
    this.userStats = { totalOrders: 0, totalReservations: 0, totalSpent: 0 };
    this.userOrders = [];
    this.userReservations = [];
  }

  loadUserStats(user: any): void {
    // Load user orders
    this.apiService.getOrders().subscribe({
      next: (orders) => {
        this.userOrders = orders.filter(order => order.userId === user.id);
        this.userStats.totalOrders = this.userOrders.length;
        this.userStats.totalSpent = this.userOrders.reduce((sum, order) => sum + order.totalAmount, 0);
      },
      error: (error) => console.error('Error loading user orders:', error)
    });

    // Load user reservations
    this.apiService.getReservations().subscribe({
      next: (reservations) => {
        this.userReservations = reservations.filter(reservation => reservation.userId === user.id);
        this.userStats.totalReservations = this.userReservations.length;
      },
      error: (error) => console.error('Error loading user reservations:', error)
    });
  }

  toggleUserStatus(user: any): void {
    const action = user.isActive ? 'deactivate' : 'activate';
    if (confirm(`Are you sure you want to ${action} this user?`)) {
      const updatedUser = { ...user, isActive: !user.isActive };
      this.apiService.updateUser(user.id, updatedUser).subscribe({
        next: () => {
          user.isActive = !user.isActive;
          this.calculateStatistics();
          this.loadUsers();
          if (this.selectedUser && this.selectedUser.id === user.id) {
            this.selectedUser.isActive = user.isActive;
          }
          alert(`User ${action}d successfully!`);
        },
        error: (error) => {
          console.error(`Error ${action}ing user:`, error);
          alert(`Error ${action}ing user`);
        }
      });
    }
  }
}
