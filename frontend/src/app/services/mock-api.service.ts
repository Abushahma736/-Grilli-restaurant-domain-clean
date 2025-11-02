import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class MockApiService {
  
  private users: any[] = [];
  private orders: any[] = [];
  private currentUser: any = null;

  constructor() {
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample users
    this.users = [
      {
        id: 1,
        email: "admin@grilli.com",
        firstName: "Admin",
        lastName: "User", 
        role: "ADMIN",
        isActive: true
      },
      {
        id: 2,
        email: "john@example.com",
        firstName: "John",
        lastName: "Doe",
        role: "CUSTOMER",
        isActive: true
      }
    ];

    // Sample orders
    this.orders = [
      {
        id: 1,
        userId: 2,
        items: [
          { name: "Grilled Chicken", price: 15.99, quantity: 2 },
          { name: "Caesar Salad", price: 8.99, quantity: 1 }
        ],
        total: 40.97,
        status: "PENDING",
        createdAt: new Date().toISOString()
      }
    ];
  }

  // Auth endpoints
  login(credentials: any): Observable<any> {
    return of({
      success: true,
      message: "Login successful",
      token: "mock-jwt-token-" + Date.now(),
    }).pipe(delay(800));
  }

  register(userData: any): Observable<any> {
    // Check if user already exists
    const existingUser = this.users.find(u => u.email === userData.email);
    
    if (existingUser) {
      return of({
        success: false,
        message: "User already exists"
      }).pipe(delay(500));
    }

    // Create new user
    const newUser = {
      id: this.users.length + 1,
      ...userData,
      role: "CUSTOMER",
      isActive: true
    };
    
    this.users.push(newUser);
    this.currentUser = newUser;

    return of({
      success: true,
      message: "User registered successfully",
      user: {
        email: newUser.email,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        role: newUser.role
      }
    }).pipe(delay(1000));
  }

  // Menu endpoints
  getMenuItems(): Observable<any> {
    const menuItems = [
      {
        id: 1,
        name: "Grilled Chicken",
        description: "Tender grilled chicken with herbs and spices",
        price: 15.99,
        imageUrl: "https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=300&fit=crop",
        category: "Main Course",
        isAvailable: true,
        isFeatured: true
      },
      {
        id: 2,
        name: "Caesar Salad",
        description: "Fresh romaine lettuce with caesar dressing",
        price: 8.99,
        imageUrl: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop",
        category: "Starters",
        isAvailable: true,
        isFeatured: false
      },
      {
        id: 3,
        name: "Chocolate Cake",
        description: "Rich chocolate cake with chocolate frosting",
        price: 6.99,
        imageUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
        category: "Desserts",
        isAvailable: true,
        isFeatured: true
      },
      {
        id: 4,
        name: "Margherita Pizza",
        description: "Classic pizza with tomato, mozzarella, and basil",
        price: 12.99,
        imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop",
        category: "Main Course",
        isAvailable: true,
        isFeatured: true
      },
      {
        id: 5,
        name: "Beef Burger",
        description: "Juicy beef patty with fresh vegetables",
        price: 14.99,
        imageUrl: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop",
        category: "Main Course",
        isAvailable: true,
        isFeatured: true
      }
    ];

    return of({
      success: true,
      data: menuItems
    }).pipe(delay(600));
  }

  // Order endpoints
  createOrder(orderData: any): Observable<any> {
    const newOrder = {
      id: this.orders.length + 1,
      userId: this.currentUser?.id || 1,
      items: orderData.items || [],
      total: orderData.total || 0,
      status: "PENDING",
      createdAt: new Date().toISOString(),
      customerName: orderData.customerName || "Guest",
      customerEmail: orderData.customerEmail || "guest@example.com",
      customerPhone: orderData.customerPhone || "",
      deliveryAddress: orderData.deliveryAddress || "",
      notes: orderData.notes || ""
    };

    this.orders.push(newOrder);

    return of({
      success: true,
      message: "Order placed successfully",
      data: { orderId: newOrder.id, order: newOrder }
    }).pipe(delay(1200));
  }

  getOrders(): Observable<any> {
    return of({
      success: true,
      data: this.orders
    }).pipe(delay(800));
  }

  getOrder(id: string): Observable<any> {
    const order = this.orders.find(o => o.id === parseInt(id));
    
    if (order) {
      return of({
        success: true,
        data: order
      }).pipe(delay(500));
    } else {
      return of({
        success: false,
        message: "Order not found"
      }).pipe(delay(500));
    }
  }

  updateOrderStatus(orderId: string, status: string): Observable<any> {
    const order = this.orders.find(o => o.id === parseInt(orderId));
    
    if (order) {
      order.status = status;
      order.updatedAt = new Date().toISOString();
      
      return of({
        success: true,
        message: "Order status updated successfully",
        data: order
      }).pipe(delay(600));
    } else {
      return of({
        success: false,
        message: "Order not found"
      }).pipe(delay(500));
    }
  }

  // Reservation endpoints
  createReservation(reservationData: any): Observable<any> {
    return of({
      success: true,
      message: "Reservation created successfully",
      data: {
        reservationId: "RES" + Date.now(),
    username: reservationData.name || "Guest",
        reservationDetails: reservationData,
        status: "CONFIRMED",
        createdAt: new Date().toISOString()
      }
    }).pipe(delay(1500));
  }

  // System status
  getSystemStatus(): Observable<any> {
    return of({
      backend: "RUNNING",
      frontend: "CONNECTED",
      database: "IN_MEMORY",
      totalUsers: this.users.length,
      totalOrders: this.orders.length,
      totalMenuItems: 5,
      lastUpdated: new Date().toISOString()
    }).pipe(delay(300));
  }
}
