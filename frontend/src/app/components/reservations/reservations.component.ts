import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReservationService } from '../../services/reservation.service';
import { Reservation, ReservationStatus, CreateReservationRequest } from '../../models/reservation.model';

@Component({
  selector: 'app-reservations',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="reservations-page">
      <div class="container">
        <div class="page-header">
          <h1>My Reservations</h1>
          <button class="btn btn-primary" (click)="showBookingForm = !showBookingForm">
            {{ showBookingForm ? 'Cancel' : 'Book New Reservation' }}
          </button>
        </div>

        <!-- Booking Form -->
        <div class="booking-form" *ngIf="showBookingForm">
          <div class="form-card">
            <h2>Book a Table</h2>
            <form (ngSubmit)="createReservation()" #bookingForm="ngForm">
              <div class="form-row">
                <div class="form-group">
                  <label for="reservationDate">Date & Time</label>
                  <input 
                    type="datetime-local" 
                    id="reservationDate" 
                    name="reservationDate"
                    [(ngModel)]="newReservation.reservationDate"
                    required
                    class="form-control">
                </div>
                <div class="form-group">
                  <label for="partySize">Party Size</label>
                  <select 
                    id="partySize" 
                    name="partySize"
                    [(ngModel)]="newReservation.partySize"
                    required
                    class="form-control">
                    <option value="">Select party size</option>
                    <option *ngFor="let size of partySizes" [value]="size">{{ size }} {{ size === 1 ? 'person' : 'people' }}</option>
                  </select>
                </div>
              </div>
              
              <div class="form-row">
                <div class="form-group">
                  <label for="contactName">Contact Name</label>
                  <input 
                    type="text" 
                    id="contactName" 
                    name="contactName"
                    [(ngModel)]="newReservation.contactName"
                    class="form-control">
                </div>
                <div class="form-group">
                  <label for="contactPhone">Contact Phone</label>
                  <input 
                    type="tel" 
                    id="contactPhone" 
                    name="contactPhone"
                    [(ngModel)]="newReservation.contactPhone"
                    class="form-control">
                </div>
              </div>
              
              <div class="form-group">
                <label for="specialRequests">Special Requests</label>
                <textarea 
                  id="specialRequests" 
                  name="specialRequests"
                  [(ngModel)]="newReservation.specialRequests"
                  rows="3"
                  class="form-control"
                  placeholder="Any special dietary requirements, celebrations, etc.">
                </textarea>
              </div>
              
              <div class="form-actions">
                <button type="submit" class="btn btn-primary" [disabled]="!bookingForm.valid || isLoading">
                  {{ isLoading ? 'Booking...' : 'Book Reservation' }}
                </button>
                <button type="button" class="btn btn-secondary" (click)="showBookingForm = false">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>

        <!-- Reservations List -->
        <div class="reservations-list">
          <div class="loading" *ngIf="isLoading">
            <div class="spinner"></div>
            <p>Loading reservations...</p>
          </div>

          <div class="no-reservations" *ngIf="!isLoading && reservations.length === 0">
            <div class="no-reservations-content">
              <i class="icon">📅</i>
              <h3>No Reservations Yet</h3>
              <p>You haven't made any reservations yet. Book your first table to get started!</p>
              <button class="btn btn-primary" (click)="showBookingForm = true">
                Book a Table
              </button>
            </div>
          </div>

          <div class="reservation-cards" *ngIf="!isLoading && reservations.length > 0">
            <div class="reservation-card" *ngFor="let reservation of reservations">
              <div class="reservation-header">
                <h3>Reservation #{{ reservation.id }}</h3>
                <span class="status-badge" [class]="reservationService.getStatusBadgeClass(reservation.status)">
                  {{ reservationService.getStatusDisplayText(reservation.status) }}
                </span>
              </div>
              
              <div class="reservation-details">
                <div class="detail-row">
                  <span class="label">Date & Time:</span>
                  <span class="value">{{ reservationService.formatReservationDate(reservation.reservationDate) }}</span>
                </div>
                <div class="detail-row">
                  <span class="label">Party Size:</span>
                  <span class="value">{{ reservation.partySize }} {{ reservation.partySize === 1 ? 'person' : 'people' }}</span>
                </div>
                <div class="detail-row" *ngIf="reservation.contactName">
                  <span class="label">Contact Name:</span>
                  <span class="value">{{ reservation.contactName }}</span>
                </div>
                <div class="detail-row" *ngIf="reservation.contactPhone">
                  <span class="label">Contact Phone:</span>
                  <span class="value">{{ reservation.contactPhone }}</span>
                </div>
                <div class="detail-row" *ngIf="reservation.specialRequests">
                  <span class="label">Special Requests:</span>
                  <span class="value">{{ reservation.specialRequests }}</span>
                </div>
                <div class="detail-row">
                  <span class="label">Booked On:</span>
                  <span class="value">{{ reservationService.formatReservationDate(reservation.createdAt) }}</span>
                </div>
              </div>
              
              <div class="reservation-actions" *ngIf="reservationService.canCancelReservation(reservation.status)">
                <button 
                  class="btn btn-danger btn-sm" 
                  (click)="cancelReservation(reservation.id)"
                  [disabled]="isLoading">
                  Cancel Reservation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .reservations-page {
      min-height: 100vh;
      padding: 2rem 0;
      background: var(--gray-100);
    }
    
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }
    
    .page-header h1 {
      color: var(--dark-color);
      margin: 0;
    }
    
    .booking-form {
      margin-bottom: 3rem;
    }
    
    .form-card {
      background: white;
      padding: 2rem;
      border-radius: 10px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    
    .form-card h2 {
      margin-bottom: 1.5rem;
      color: var(--dark-color);
    }
    
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-bottom: 1rem;
    }
    
    .form-group {
      display: flex;
      flex-direction: column;
    }
    
    .form-group label {
      margin-bottom: 0.5rem;
      font-weight: 600;
      color: var(--dark-color);
    }
    
    .form-control {
      padding: 0.75rem;
      border: 2px solid #e1e5e9;
      border-radius: 5px;
      font-size: 1rem;
      transition: border-color 0.3s ease;
    }
    
    .form-control:focus {
      outline: none;
      border-color: var(--primary-color);
    }
    
    .form-actions {
      display: flex;
      gap: 1rem;
      margin-top: 1.5rem;
    }
    
    .loading {
      text-align: center;
      padding: 3rem;
    }
    
    .spinner {
      width: 40px;
      height: 40px;
      border: 4px solid #f3f3f3;
      border-top: 4px solid var(--primary-color);
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 1rem;
    }
    
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    
    .no-reservations {
      text-align: center;
      padding: 4rem 2rem;
    }
    
    .no-reservations-content i {
      font-size: 4rem;
      margin-bottom: 1rem;
    }
    
    .no-reservations-content h3 {
      color: var(--dark-color);
      margin-bottom: 1rem;
    }
    
    .no-reservations-content p {
      color: var(--gray-600);
      margin-bottom: 2rem;
    }
    
    .reservation-cards {
      display: grid;
      gap: 1.5rem;
    }
    
    .reservation-card {
      background: white;
      padding: 1.5rem;
      border-radius: 10px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      transition: transform 0.2s ease;
    }
    
    .reservation-card:hover {
      transform: translateY(-2px);
    }
    
    .reservation-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
    }
    
    .reservation-header h3 {
      color: var(--dark-color);
      margin: 0;
    }
    
    .status-badge {
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      font-size: 0.875rem;
      font-weight: 600;
    }
    
    .badge-warning { background-color: #fff3cd; color: #856404; }
    .badge-info { background-color: #d1ecf1; color: #0c5460; }
    .badge-primary { background-color: #cce5ff; color: #004085; }
    .badge-success { background-color: #d4edda; color: #155724; }
    .badge-danger { background-color: #f8d7da; color: #721c24; }
    .badge-secondary { background-color: #e2e3e5; color: #383d41; }
    
    .reservation-details {
      margin-bottom: 1rem;
    }
    
    .detail-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 0.5rem;
    }
    
    .detail-row .label {
      font-weight: 600;
      color: var(--gray-600);
    }
    
    .detail-row .value {
      color: var(--dark-color);
    }
    
    .reservation-actions {
      border-top: 1px solid #e1e5e9;
      padding-top: 1rem;
      text-align: right;
    }
    
    .btn {
      padding: 0.5rem 1rem;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-weight: 600;
      text-decoration: none;
      display: inline-block;
      transition: all 0.3s ease;
    }
    
    .btn-primary {
      background-color: var(--primary-color);
      color: white;
    }
    
    .btn-primary:hover {
      background-color: #0056b3;
    }
    
    .btn-secondary {
      background-color: var(--gray-600);
      color: white;
    }
    
    .btn-secondary:hover {
      background-color: #545b62;
    }
    
    .btn-danger {
      background-color: #dc3545;
      color: white;
    }
    
    .btn-danger:hover {
      background-color: #c82333;
    }
    
    .btn-sm {
      padding: 0.375rem 0.75rem;
      font-size: 0.875rem;
    }
    
    .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    
    @media (max-width: 768px) {
      .page-header {
        flex-direction: column;
        gap: 1rem;
        align-items: stretch;
      }
      
      .form-row {
        grid-template-columns: 1fr;
      }
      
      .form-actions {
        flex-direction: column;
      }
      
      .reservation-header {
        flex-direction: column;
        align-items: stretch;
        gap: 0.5rem;
      }
      
      .detail-row {
        flex-direction: column;
        gap: 0.25rem;
      }
    }
  `]
})
export class ReservationsComponent implements OnInit {
  reservations: Reservation[] = [];
  isLoading = false;
  showBookingForm = false;
  partySizes = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  
  newReservation: CreateReservationRequest = {
    reservationDate: '',
    partySize: 0,
    specialRequests: '',
    contactName: '',
    contactPhone: ''
  };

  constructor(public reservationService: ReservationService) {}

  ngOnInit() {
    this.loadReservations();
  }

  loadReservations() {
    this.isLoading = true;
    console.log('Loading reservations from API...');
    this.reservationService.getUserReservations().subscribe({
      next: (reservations) => {
        console.log('Reservations loaded:', reservations.length, 'reservations');
        console.log('Data:', reservations);
        this.reservations = reservations;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading reservations:', error);
        this.isLoading = false;
        alert('Error loading reservations. Please try again.');
      }
    });
  }

  createReservation() {
    if (!this.newReservation.reservationDate || !this.newReservation.partySize) {
      alert('Please fill in all required fields.');
      return;
    }

    console.log('Creating reservation with data:', this.newReservation);
    this.isLoading = true;
    this.reservationService.createReservation(this.newReservation).subscribe({
      next: (reservation) => {
        console.log('Reservation created successfully:', reservation);
        console.log('Reloading reservations list...');
        this.loadReservations();
        this.showBookingForm = false;
        this.resetForm();
        this.isLoading = false;
        alert('Reservation created successfully! ID: ' + reservation.id);
        // Force page refresh to show latest data
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      },
      error: (error) => {
        console.error('Error creating reservation:', error);
        console.error('Error details:', error.error);
        this.isLoading = false;
        alert('Error creating reservation: ' + (error.error?.message || error.message || 'Unknown error'));
      }
    });
  }

  cancelReservation(id: number) {
    if (confirm('Are you sure you want to cancel this reservation?')) {
      this.isLoading = true;
      this.reservationService.cancelReservation(id).subscribe({
        next: () => {
          this.loadReservations();
          this.isLoading = false;
          alert('Reservation cancelled successfully!');
        },
        error: (error) => {
          console.error('Error cancelling reservation:', error);
          this.isLoading = false;
          alert('Error cancelling reservation. Please try again.');
        }
      });
    }
  }

  resetForm() {
    this.newReservation = {
      reservationDate: '',
      partySize: 0,
      specialRequests: '',
      contactName: '',
      contactPhone: ''
    };
  }
}
