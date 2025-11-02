import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../services/api.service';

/**
 * Order Management Component for Admin Panel
 * 
 * Provides comprehensive order management functionality:
 * - View all orders with filtering and search
 * - Update order status (PENDING, PREPARING, COMPLETED, CANCELLED)
 * - View order details and items
 * - Real-time order tracking
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Component({
  selector: 'app-order-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="order-management">
      <div class="container">
        <!-- Page Header -->
        <div class="page-header">
          <h1><i class="fas fa-shopping-cart"></i> Order Management</h1>
          <p>Manage all restaurant orders and their status</p>
        </div>

        <!-- Filters and Search -->
        <div class="filters-section">
          <div class="search-box">
            <i class="fas fa-search"></i>
            <input type="text" placeholder="Search by customer name or order ID..." 
                   [(ngModel)]="searchTerm" (input)="filterOrders()">
          </div>
          
          <div class="filter-buttons">
            <button class="filter-btn" [class.active]="selectedStatus === 'ALL'" 
                    (click)="filterByStatus('ALL')">
              All Orders ({{orders.length}})
            </button>
            <button class="filter-btn" [class.active]="selectedStatus === 'PENDING'" 
                    (click)="filterByStatus('PENDING')">
              Pending ({{getOrdersByStatus('PENDING').length}})
            </button>
            <button class="filter-btn" [class.active]="selectedStatus === 'PREPARING'" 
                    (click)="filterByStatus('PREPARING')">
              Preparing ({{getOrdersByStatus('PREPARING').length}})
            </button>
            <button class="filter-btn" [class.active]="selectedStatus === 'DELIVERED'" 
                    (click)="filterByStatus('DELIVERED')">
              Completed ({{getOrdersByStatus('DELIVERED').length}})
            </button>
            <button class="filter-btn" [class.active]="selectedStatus === 'CANCELLED'" 
                    (click)="filterByStatus('CANCELLED')">
              Cancelled ({{getOrdersByStatus('CANCELLED').length}})
            </button>
          </div>
        </div>

        <!-- Orders Table -->
        <div class="orders-section">
          <div class="orders-table" *ngIf="filteredOrders.length > 0; else noOrders">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Contact</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let order of filteredOrders">
                  <td>#{{order.id}}</td>
                  <td>{{order.customerName}}</td>
                  <td>{{order.contactPhone}}</td>
                  <td>{{order.orderItems?.length || 0}} items</td>
                  <td>{{order.totalAmount}}</td>
                  <td>
                    <span class="status-badge" [ngClass]="getStatusClass(order.status)">
                      {{ getStatusDisplay(order.status) }}
                    </span>
                  </td>
                  <td>{{formatDate(order.createdAt)}}</td>
                  <td>
                    <button class="btn-sm btn-primary" (click)="viewOrderDetails(order)">
                      <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-sm btn-success" (click)="updateOrderStatus(order, 'PREPARING')" 
                            *ngIf="order.status === 'PENDING'">
                      <i class="fas fa-play"></i>
                    </button>
                    <button class="btn-sm btn-warning" (click)="updateOrderStatus(order, 'DELIVERED')" 
                            *ngIf="order.status === 'PREPARING'">
                      <i class="fas fa-check"></i>
                    </button>
                    <button class="btn-sm btn-danger" (click)="updateOrderStatus(order, 'CANCELLED')"
                            *ngIf="order.status === 'PENDING' || order.status === 'PREPARING'">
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
              <p>No orders found</p>
            </div>
          </ng-template>
        </div>

        <!-- Order Details Modal -->
        <div class="modal" *ngIf="selectedOrder" (click)="closeOrderDetails()">
          <div class="modal-content" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h2>Order Details #{{selectedOrder.id}}</h2>
              <button class="close-btn" (click)="closeOrderDetails()">
                <i class="fas fa-times"></i>
              </button>
            </div>
            
            <div class="modal-body">
              <div class="order-info">
                <div class="info-row">
                  <label>Customer:</label>
                  <span>{{selectedOrder.customerName}}</span>
                </div>
                <div class="info-row">
                  <label>Contact:</label>
                  <span>{{selectedOrder.contactPhone}}</span>
                </div>
                <div class="info-row">
                  <label>Delivery Address:</label>
                  <span>{{selectedOrder.deliveryAddress || 'Dine-in'}}</span>
                </div>
                <div class="info-row">
                  <label>Table Number:</label>
                  <span>{{selectedOrder.tableNumber || 'N/A'}}</span>
                </div>
                <div class="info-row">
                  <label>Status:</label>
                  <span class="status-badge" [ngClass]="getStatusClass(selectedOrder.status)">
                    {{ getStatusDisplay(selectedOrder.status) }}
                  </span>
                </div>
                <div class="info-row">
                  <label>Special Instructions:</label>
                  <span>{{selectedOrder.specialInstructions || 'None'}}</span>
                </div>
              </div>

              <div class="order-items">
                <h3>Order Items</h3>
                <div class="items-list">
                  <div class="item-row" *ngFor="let item of selectedOrder.orderItems">
                    <div class="item-info">
                      <span class="item-name">{{item.menuItem?.name}}</span>
                      <span class="item-quantity">x{{item.quantity}}</span>
                    </div>
                    <div class="item-price">{{item.price}}</div>
                  </div>
                </div>
                <div class="total-row">
                  <strong>Total: {{selectedOrder.totalAmount}}</strong>
                </div>
              </div>

              <div class="status-actions" *ngIf="selectedOrder.status === 'PENDING' || selectedOrder.status === 'PREPARING'">
                <h3>Update Status</h3>
                <div class="action-buttons">
                  <button class="btn btn-success" (click)="updateOrderStatus(selectedOrder, 'PREPARING')" 
                          *ngIf="selectedOrder.status === 'PENDING'">
                    <i class="fas fa-play"></i> Start Preparing
                  </button>
                  <button class="btn btn-warning" (click)="updateOrderStatus(selectedOrder, 'DELIVERED')" 
                          *ngIf="selectedOrder.status === 'PREPARING'">
                    <i class="fas fa-check"></i> Mark Delivered
                  </button>
                  <button class="btn btn-danger" (click)="updateOrderStatus(selectedOrder, 'CANCELLED')">
                    <i class="fas fa-times"></i> Cancel Order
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
    .order-management {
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

    .filter-buttons {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    .filter-btn {
      padding: 0.5rem 1rem;
      border: 2px solid #e9ecef;
      background: white;
      border-radius: 25px;
      cursor: pointer;
      transition: all 0.3s ease;
      font-size: 0.9rem;
      font-weight: 500;
    }

    .filter-btn:hover {
      border-color: #667eea;
      color: #667eea;
    }

    .filter-btn.active {
      background: #667eea;
      border-color: #667eea;
      color: white;
    }

    .orders-section {
      background: white;
      border-radius: 15px;
      padding: 1.5rem;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }

    .orders-table {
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

    .btn-warning {
      background: #ffc107;
      color: #212529;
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
      max-width: 600px;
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

    .order-info {
      margin-bottom: 2rem;
    }

    .info-row {
      display: flex;
      margin-bottom: 0.5rem;
    }

    .info-row label {
      font-weight: 600;
      width: 150px;
      color: #333;
    }

    .info-row span {
      color: #666;
    }

    .order-items h3 {
      margin-bottom: 1rem;
      color: #333;
    }

    .items-list {
      margin-bottom: 1rem;
    }

    .item-row {
      display: flex;
      justify-content: space-between;
      padding: 0.5rem 0;
      border-bottom: 1px solid #eee;
    }

    .item-info {
      display: flex;
      gap: 1rem;
    }

    .item-name {
      font-weight: 500;
    }

    .item-quantity {
      color: #666;
    }

    .item-price {
      font-weight: 600;
      color: #333;
    }

    .total-row {
      text-align: right;
      padding: 1rem 0;
      border-top: 2px solid #333;
      font-size: 1.1rem;
    }

    .status-actions h3 {
      margin-bottom: 1rem;
      color: #333;
    }

    .action-buttons {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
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
      .filter-buttons {
        flex-direction: column;
      }
      
      .filter-btn {
        text-align: center;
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
    }
  `]
})
export class OrderManagementComponent implements OnInit {
  orders: any[] = [];
  filteredOrders: any[] = [];
  selectedOrder: any = null;
  searchTerm: string = '';
  selectedStatus: string = 'ALL';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.apiService.getOrders().subscribe({
      next: (orders) => {
        this.orders = orders;
        this.filteredOrders = orders;
      },
      error: (error) => {
        console.error('Error loading orders:', error);
        alert('Error loading orders');
      }
    });
  }

  filterOrders(): void {
    let filtered = this.orders;

    // Filter by search term
    if (this.searchTerm) {
      filtered = filtered.filter(order => 
        order.customerName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        order.id.toString().includes(this.searchTerm)
      );
    }

    // Filter by status
    if (this.selectedStatus !== 'ALL') {
      filtered = filtered.filter(order => order.status === this.selectedStatus);
    }

    this.filteredOrders = filtered;
  }

  filterByStatus(status: string): void {
    this.selectedStatus = status;
    this.filterOrders();
  }

  getOrdersByStatus(status: string): any[] {
    return this.orders.filter(order => order.status === status);
  }

  getStatusClass(status: string): string {
    return status.toLowerCase();
  }

  getStatusDisplay(status: string): string {
    return status === 'DELIVERED' ? 'COMPLETED' : status;
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleString();
  }

  viewOrderDetails(order: any): void {
    this.selectedOrder = order;
  }

  closeOrderDetails(): void {
    this.selectedOrder = null;
  }

  updateOrderStatus(order: any, newStatus: string): void {
    const statusMessages = {
      'PREPARING': 'Are you sure you want to start preparing this order?',
      'DELIVERED': 'Are you sure you want to mark this order as delivered?',
      'CANCELLED': 'Are you sure you want to cancel this order?'
    };

    if (confirm(statusMessages[newStatus as keyof typeof statusMessages])) {
      this.apiService.updateOrderStatus(order.id, newStatus).subscribe({
        next: () => {
          order.status = newStatus;
          this.loadOrders();
          this.closeOrderDetails();
          alert(`Order ${newStatus.toLowerCase()} successfully!`);
        },
        error: (error) => {
          console.error('Error updating order status:', error);
          alert('Error updating order status');
        }
      });
    }
  }
}
