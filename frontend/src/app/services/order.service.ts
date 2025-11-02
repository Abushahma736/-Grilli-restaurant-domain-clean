import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface CreateOrderRequest {
  customerName: string;
  tableNumber: string;
  contactPhone: string;
  deliveryAddress: string;
  specialInstructions?: string;
  orderItems: {
    menuItemId: number;
    quantity: number;
    specialInstructions?: string;
  }[];
}

export interface OrderResponse {
  id: number;
  customerName: string;
  tableNumber: string;
  contactPhone: string;
  deliveryAddress: string;
  specialInstructions: string;
  totalAmount: number;
  status: string;
  createdAt: string;
  estimatedDeliveryTime: string;
  orderItems: {
    id: number;
    menuItemName: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    specialInstructions: string;
  }[];
}

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private apiUrl = environment.apiUrl || 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  createOrder(orderData: CreateOrderRequest): Observable<OrderResponse> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.post<OrderResponse>(`${this.apiUrl}/api/orders`, orderData, { headers });
  }

  getUserOrders(): Observable<OrderResponse[]> {
    return this.http.get<OrderResponse[]>(`${this.apiUrl}/api/orders`);
  }

  getOrderById(id: number): Observable<OrderResponse> {
    return this.http.get<OrderResponse>(`${this.apiUrl}/api/orders/${id}`);
  }
}
