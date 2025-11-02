import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { 
  Reservation, 
  CreateReservationRequest, 
  UpdateReservationRequest, 
  UpdateReservationStatusRequest,
  ReservationStatistics,
  ReservationStatus 
} from '../models/reservation.model';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private apiUrl = 'http://localhost:8080/api/reservations';
  private reservationsSubject = new BehaviorSubject<Reservation[]>([]);
  public reservations$ = this.reservationsSubject.asObservable();

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('auth_token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : ''
    });
  }

  /**
   * Create a new reservation
   */
  createReservation(request: CreateReservationRequest): Observable<Reservation> {
    return this.http.post<Reservation>(this.apiUrl, request, { headers: this.getHeaders() })
      .pipe(tap(() => this.refreshReservations()));
  }

  /**
   * Get user's reservations
   */
  getUserReservations(): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(this.apiUrl, { headers: this.getHeaders() })
      .pipe(tap(reservations => this.reservationsSubject.next(reservations)));
  }

  /**
   * Get reservation by ID
   */
  getReservationById(id: number): Observable<Reservation> {
    return this.http.get<Reservation>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  /**
   * Update reservation
   */
  updateReservation(id: number, request: UpdateReservationRequest): Observable<Reservation> {
    return this.http.put<Reservation>(`${this.apiUrl}/${id}`, request, { headers: this.getHeaders() })
      .pipe(tap(() => this.refreshReservations()));
  }

  /**
   * Cancel reservation
   */
  cancelReservation(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/cancel`, {}, { headers: this.getHeaders() })
      .pipe(tap(() => this.refreshReservations()));
  }

  /**
   * Get all reservations (Admin only)
   */
  getAllReservations(): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(`${this.apiUrl}/admin/all`, { headers: this.getHeaders() });
  }

  /**
   * Get upcoming reservations (Admin only)
   */
  getUpcomingReservations(): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(`${this.apiUrl}/admin/upcoming`, { headers: this.getHeaders() });
  }

  /**
   * Get reservations by status (Admin only)
   */
  getReservationsByStatus(status: ReservationStatus): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(`${this.apiUrl}/admin/status/${status}`, { headers: this.getHeaders() });
  }

  /**
   * Update reservation status (Admin only)
   */
  updateReservationStatus(id: number, request: UpdateReservationStatusRequest): Observable<Reservation> {
    return this.http.put<Reservation>(`${this.apiUrl}/${id}/status`, request, { headers: this.getHeaders() })
      .pipe(tap(() => this.refreshReservations()));
  }

  /**
   * Get reservation statistics (Admin only)
   */
  getReservationStatistics(): Observable<ReservationStatistics> {
    return this.http.get<ReservationStatistics>(`${this.apiUrl}/admin/statistics`, { headers: this.getHeaders() });
  }

  /**
   * Refresh reservations list
   */
  private refreshReservations(): void {
    this.getUserReservations().subscribe();
  }

  /**
   * Format reservation date for display
   */
  formatReservationDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  /**
   * Get status badge class
   */
  getStatusBadgeClass(status: ReservationStatus): string {
    switch (status) {
      case ReservationStatus.PENDING:
        return 'badge-warning';
      case ReservationStatus.CONFIRMED:
        return 'badge-info';
      case ReservationStatus.CHECKED_IN:
        return 'badge-primary';
      case ReservationStatus.COMPLETED:
        return 'badge-success';
      case ReservationStatus.CANCELLED:
        return 'badge-danger';
      case ReservationStatus.NO_SHOW:
        return 'badge-secondary';
      default:
        return 'badge-light';
    }
  }

  /**
   * Get status display text
   */
  getStatusDisplayText(status: ReservationStatus): string {
    switch (status) {
      case ReservationStatus.PENDING:
        return 'Pending';
      case ReservationStatus.CONFIRMED:
        return 'Confirmed';
      case ReservationStatus.CHECKED_IN:
        return 'Checked In';
      case ReservationStatus.COMPLETED:
        return 'Completed';
      case ReservationStatus.CANCELLED:
        return 'Cancelled';
      case ReservationStatus.NO_SHOW:
        return 'No Show';
      default:
        return 'Unknown';
    }
  }

  /**
   * Check if reservation can be cancelled
   */
  canCancelReservation(status: ReservationStatus): boolean {
    return status === ReservationStatus.PENDING || status === ReservationStatus.CONFIRMED;
  }

  /**
   * Check if reservation can be updated
   */
  canUpdateReservation(status: ReservationStatus): boolean {
    return status === ReservationStatus.PENDING || status === ReservationStatus.CONFIRMED;
  }
}
