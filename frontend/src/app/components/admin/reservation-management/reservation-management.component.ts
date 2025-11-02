import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../services/api.service';

/**
 * Reservation Management Component for Admin Panel
 * 
 * Provides comprehensive reservation management functionality:
 * - View all reservations with filtering
 * - Confirm/cancel reservations
 * - View reservation details
 * - Filter by date and status
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Component({
  selector: 'app-reservation-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="reservation-management">
      <div class="container">
        <!-- Page Header -->
        <div class="page-header">
          <h1><i class="fas fa-calendar-alt"></i> Reservation Management</h1>
          <p>Manage all restaurant reservations and bookings</p>
        </div>

        <!-- Filters and Search -->
        <div class="filters-section">
          <div class="search-box">
            <i class="fas fa-search"></i>
            <input type="text" placeholder="Search by customer name or phone..." 
                   [(ngModel)]="searchTerm" (input)="filterReservations()">
          </div>
          
          <div class="filter-row">
            <div class="filter-group">
              <label>Filter by Status:</label>
              <select [(ngModel)]="selectedStatus" (change)="filterReservations()">
                <option value="ALL">All Reservations</option>
                <option value="PENDING">Pending</option>
                <option value="CONFIRMED">Confirmed</option>
                <option value="CANCELLED">Cancelled</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </div>
            
            <div class="filter-group">
              <label>Filter by Date:</label>
              <input type="date" [(ngModel)]="selectedDate" (change)="filterReservations()">
            </div>
            
            <div class="filter-group">
              <button class="btn btn-secondary" (click)="clearFilters()">
                <i class="fas fa-times"></i> Clear Filters
              </button>
            </div>
          </div>
        </div>

        <!-- Reservations Table -->
        <div class="reservations-section">
          <div class="reservations-table" *ngIf="filteredReservations.length > 0; else noReservations">
            <table>
              <thead>
                <tr>
                  <th>Reservation ID</th>
                  <th>Customer</th>
                  <th>Contact</th>
                  <th>Party Size</th>
                  <th>Date & Time</th>
                  <th>Status</th>
                  <th>Special Requests</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let reservation of filteredReservations">
                  <td>#{{reservation.id}}</td>
                  <td>{{reservation.contactName}}</td>
                  <td>{{reservation.contactPhone}}</td>
                  <td>{{reservation.partySize}} people</td>
                  <td>{{formatDateTime(reservation.reservationDate)}}</td>
                  <td>
                    <span class="status-badge" [ngClass]="getStatusClass(reservation.status)">
                      {{reservation.status}}
                    </span>
                  </td>
                  <td>{{reservation.specialRequests || 'None'}}</td>
                  <td>
                    <button class="btn-sm btn-primary" (click)="viewReservationDetails(reservation)">
                      <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-sm btn-success" (click)="confirmReservation(reservation)" 
                            *ngIf="reservation.status === 'PENDING'">
                      <i class="fas fa-check"></i>
                    </button>
                    <button class="btn-sm btn-danger" (click)="cancelReservation(reservation)"
                            *ngIf="reservation.status === 'PENDING' || reservation.status === 'CONFIRMED'">
                      <i class="fas fa-times"></i>
                    </button>
                    <button class="btn-sm btn-info" (click)="completeReservation(reservation)"
                            *ngIf="reservation.status === 'CONFIRMED'">
                      <i class="fas fa-check-double"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <ng-template #noReservations>
            <div class="no-data">
              <i class="fas fa-calendar-alt"></i>
              <p>No reservations found</p>
            </div>
          </ng-template>
        </div>

        <!-- Reservation Details Modal -->
        <div class="modal" *ngIf="selectedReservation" (click)="closeReservationDetails()">
          <div class="modal-content" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h2>Reservation Details #{{selectedReservation.id}}</h2>
              <button class="close-btn" (click)="closeReservationDetails()">
                <i class="fas fa-times"></i>
              </button>
            </div>
            
            <div class="modal-body">
              <div class="reservation-info">
                <div class="info-row">
                  <label>Customer Name:</label>
                  <span>{{selectedReservation.contactName}}</span>
                </div>
                <div class="info-row">
                  <label>Contact Phone:</label>
                  <span>{{selectedReservation.contactPhone}}</span>
                </div>
                <div class="info-row">
                  <label>Party Size:</label>
                  <span>{{selectedReservation.partySize}} people</span>
                </div>
                <div class="info-row">
                  <label>Reservation Date:</label>
                  <span>{{formatDateTime(selectedReservation.reservationDate)}}</span>
                </div>
                <div class="info-row">
                  <label>Status:</label>
                  <span class="status-badge" [ngClass]="getStatusClass(selectedReservation.status)">
                    {{selectedReservation.status}}
                  </span>
                </div>
                <div class="info-row">
                  <label>Special Requests:</label>
                  <span>{{selectedReservation.specialRequests || 'None'}}</span>
                </div>
                <div class="info-row">
                  <label>Created:</label>
                  <span>{{formatDateTime(selectedReservation.createdAt)}}</span>
                </div>
                <div class="info-row" *ngIf="selectedReservation.user">
                  <label>User Account:</label>
                  <span>{{selectedReservation.user.firstName}} {{selectedReservation.user.lastName}} ({{selectedReservation.user.email}})</span>
                </div>
              </div>

              <div class="status-actions" *ngIf="selectedReservation.status === 'PENDING' || selectedReservation.status === 'CONFIRMED'">
                <h3>Update Status</h3>
                <div class="action-buttons">
                  <button class="btn btn-success" (click)="confirmReservation(selectedReservation)" 
                          *ngIf="selectedReservation.status === 'PENDING'">
                    <i class="fas fa-check"></i> Confirm Reservation
                  </button>
                  <button class="btn btn-info" (click)="completeReservation(selectedReservation)" 
                          *ngIf="selectedReservation.status === 'CONFIRMED'">
                    <i class="fas fa-check-double"></i> Mark as Completed
                  </button>
                  <button class="btn btn-danger" (click)="cancelReservation(selectedReservation)">
                    <i class="fas fa-times"></i> Cancel Reservation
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
    .reservation-management {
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

    .filter-group select,
    .filter-group input {
      padding: 0.75rem;
      border: 2px solid #e9ecef;
      border-radius: 8px;
      font-size: 1rem;
      transition: border-color 0.3s ease;
    }

    .filter-group select:focus,
    .filter-group input:focus {
      outline: none;
      border-color: #667eea;
    }

    .reservations-section {
      background: white;
      border-radius: 15px;
      padding: 1.5rem;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }

    .reservations-table {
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

    .status-badge.confirmed {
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

    .btn-info {
      background: #17a2b8;
      color: white;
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

    .reservation-info {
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
    }
  `]
})
export class ReservationManagementComponent implements OnInit {
  reservations: any[] = [];
  filteredReservations: any[] = [];
  selectedReservation: any = null;
  searchTerm: string = '';
  selectedStatus: string = 'ALL';
  selectedDate: string = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadReservations();
  }

  loadReservations(): void {
    this.apiService.getReservations().subscribe({
      next: (reservations: any[]) => {
        this.reservations = reservations;
        this.filteredReservations = reservations;
      },
      error: (error: any) => {
        console.error('Error loading reservations:', error);
        alert('Error loading reservations');
      }
    });
  }

  filterReservations(): void {
    let filtered = this.reservations;

    // Filter by search term
    if (this.searchTerm) {
      filtered = filtered.filter(reservation => 
        reservation.contactName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        reservation.contactPhone.includes(this.searchTerm)
      );
    }

    // Filter by status
    if (this.selectedStatus !== 'ALL') {
      filtered = filtered.filter(reservation => reservation.status === this.selectedStatus);
    }

    // Filter by date
    if (this.selectedDate) {
      const selectedDate = new Date(this.selectedDate);
      filtered = filtered.filter(reservation => {
        const reservationDate = new Date(reservation.reservationDate);
        return reservationDate.toDateString() === selectedDate.toDateString();
      });
    }

    this.filteredReservations = filtered;
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedStatus = 'ALL';
    this.selectedDate = '';
    this.filteredReservations = this.reservations;
  }

  getStatusClass(status: string): string {
    return status.toLowerCase();
  }

  formatDateTime(dateString: string): string {
    return new Date(dateString).toLocaleString();
  }

  viewReservationDetails(reservation: any): void {
    this.selectedReservation = reservation;
  }

  closeReservationDetails(): void {
    this.selectedReservation = null;
  }

  confirmReservation(reservation: any): void {
    if (confirm('Are you sure you want to confirm this reservation?')) {
      this.apiService.updateReservationStatus(reservation.id, 'CONFIRMED').subscribe({
        next: () => {
          reservation.status = 'CONFIRMED';
          this.loadReservations();
          this.closeReservationDetails();
          alert('Reservation confirmed successfully!');
        },
        error: (error) => {
          console.error('Error confirming reservation:', error);
          alert('Error confirming reservation');
        }
      });
    }
  }

  cancelReservation(reservation: any): void {
    if (confirm('Are you sure you want to cancel this reservation?')) {
      this.apiService.updateReservationStatus(reservation.id, 'CANCELLED').subscribe({
        next: () => {
          reservation.status = 'CANCELLED';
          this.loadReservations();
          this.closeReservationDetails();
          alert('Reservation cancelled successfully!');
        },
        error: (error) => {
          console.error('Error cancelling reservation:', error);
          alert('Error cancelling reservation');
        }
      });
    }
  }

  completeReservation(reservation: any): void {
    if (confirm('Are you sure you want to mark this reservation as completed?')) {
      this.apiService.updateReservationStatus(reservation.id, 'COMPLETED').subscribe({
        next: () => {
          reservation.status = 'COMPLETED';
          this.loadReservations();
          this.closeReservationDetails();
          alert('Reservation marked as completed!');
        },
        error: (error) => {
          console.error('Error completing reservation:', error);
          alert('Error completing reservation');
        }
      });
    }
  }
}
