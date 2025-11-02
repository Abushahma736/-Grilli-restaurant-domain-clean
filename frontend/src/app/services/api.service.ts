import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, of, from } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { MockApiService } from './mock-api.service';

/**
 * API Service for Grilli Restaurant Management System
 * 
 * Provides centralized HTTP client functionality for all API calls.
 * Handles authentication headers, error handling, and common HTTP operations.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Injectable({
  providedIn: 'root'
})
export class ApiService {
  
  private readonly baseUrl = environment.apiUrl;
  private backendAvailable = true;
  
  constructor(
    private http: HttpClient,
    private mockApi: MockApiService
  ) {
    // Check backend availability on startup
    this.checkBackendAvailability();
  }

  private checkBackendAvailability() {
    this.http.get(`${this.baseUrl}/quick-health`).subscribe({
      next: () => {
        this.backendAvailable = true;
        console.log('✅ Backend connected');
      },
      error: () => {
        this.backendAvailable = false;
        console.log('⚠️ Backend offline - Using mock data');
      }
    });
  }
  
  /**
   * Get authentication headers with JWT token
   */
  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('auth_token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : ''
    });
  }
  
  /**
   * GET request
   */
  get<T>(endpoint: string, params?: any): Observable<T> {
    const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
    return this.http.get<T>(`${this.baseUrl}${endpoint}`, {
      headers: this.getAuthHeaders(),
      params: httpParams
    });
  }
  
  /**
   * POST request
   */
  post<T>(endpoint: string, data: any): Observable<T> {
    return this.http.post<T>(`${this.baseUrl}${endpoint}`, data, {
      headers: this.getAuthHeaders()
    });
  }
  
  /**
   * PUT request
   */
  put<T>(endpoint: string, data: any): Observable<T> {
    return this.http.put<T>(`${this.baseUrl}${endpoint}`, data, {
      headers: this.getAuthHeaders()
    });
  }
  
  /**
   * DELETE request
   */
  delete<T>(endpoint: string): Observable<T> {
    return this.http.delete<T>(`${this.baseUrl}${endpoint}`, {
      headers: this.getAuthHeaders()
    });
  }
  
  /**
   * PATCH request
   */
  patch<T>(endpoint: string, data: any): Observable<T> {
    return this.http.patch<T>(`${this.baseUrl}${endpoint}`, data, {
      headers: this.getAuthHeaders()
    });
  }
  
  /**
   * Upload file
   */
  uploadFile<T>(endpoint: string, file: File): Observable<T> {
    const formData = new FormData();
    formData.append('file', file);
    
    const token = localStorage.getItem('auth_token');
    const headers = new HttpHeaders({
      'Authorization': token ? `Bearer ${token}` : ''
    });
    
    return this.http.post<T>(`${this.baseUrl}${endpoint}`, formData, {
      headers: headers
    });
  }
  
  /**
   * Download file
   */
  downloadFile(endpoint: string, filename: string): Observable<Blob> {
    return this.http.get(`${this.baseUrl}${endpoint}`, {
      headers: this.getAuthHeaders(),
      responseType: 'blob'
    });
  }
  
  /**
   * Health check endpoint
   */
  healthCheck(): Observable<any> {
    return this.http.get(`${this.baseUrl}/health`);
  }

  // Admin Management Methods

  /**
   * Get all users (admin only)
   */
  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/api/admin/users`, {
      headers: this.getAuthHeaders()
    }).pipe(
      catchError(() => of([]))
    );
  }

  /**
   * Update user (admin only)
   */
  updateUser(userId: number, userData: any): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/api/admin/users/${userId}`, userData, {
      headers: this.getAuthHeaders()
    }).pipe(
      catchError(() => of({}))
    );
  }

  /**
   * Update order status (admin only)
   */
  updateOrderStatus(orderId: number, status: string): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/api/admin/orders/${orderId}/status`, { status }).pipe(
      catchError(() => of({}))
    );
  }

  /**
   * Update reservation status (admin only)
   */
  updateReservationStatus(reservationId: number, status: string): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/api/admin/reservations/${reservationId}/status`, { status }).pipe(
      catchError(() => of({}))
    );
  }

  /**
   * Get menu items (Public)
   */
  getMenuItemsPublic(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/api/menu`).pipe(
      catchError(() => of([]))
    );
  }

  /**
   * Get all menu items (Admin)
   */
  getMenuItems(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/api/admin/menu`).pipe(
      catchError(() => of([]))
    );
  }

  /**
   * Create menu item (admin only)
   */
  createMenuItem(menuItem: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/api/admin/menu`, menuItem).pipe(
      catchError((error) => {
        console.error('Error creating menu item:', error);
        // Re-throw the error so the component can handle it properly
        throw error;
      })
    );
  }

  /**
   * Update menu item (admin only)
   */
  updateMenuItem(menuItemId: number, menuItem: any): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/api/admin/menu/${menuItemId}`, menuItem).pipe(
      catchError((error) => {
        console.error('Error updating menu item:', error);
        // Re-throw the error so the component can handle it properly
        throw error;
      })
    );
  }

  /**
   * Delete menu item (Admin)
   */
  deleteMenuItem(menuItemId: number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/api/admin/menu/${menuItemId}`).pipe(
      catchError(() => of({}))
    );
  }

  /**
   * Delete order (Admin)
   */
  deleteOrder(orderId: number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/api/admin/orders/${orderId}`).pipe(
      catchError(() => of({}))
    );
  }

  /**
   * Get all orders (Admin)
   */
  getOrders(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/api/admin/orders`).pipe(
      catchError(() => of([]))
    );
  }

  /**
   * Get all reservations (Admin)
   */
  getReservations(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/api/admin/reservations`).pipe(
      catchError(() => of([]))
    );
  }

  /**
   * Delete reservation (Admin)
   */
  deleteReservation(reservationId: number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/api/admin/reservations/${reservationId}`).pipe(
      catchError(() => of({}))
    );
  }

  /**
   * Update user status (Admin)
   */
  updateUserStatus(userId: number, isActive: boolean): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/api/admin/users/${userId}/status`, { isActive }).pipe(
      catchError(() => of({}))
    );
  }

  /**
   * Delete user (Admin)
   */
  deleteUser(userId: number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/api/admin/users/${userId}`).pipe(
      catchError(() => of({}))
    );
  }
}
