import { Routes } from '@angular/router';

/**
 * Application Routes Configuration
 * 
 * Defines all the routes for the Grilli Restaurant Management System.
 * Includes routes for public pages, authenticated user pages, and admin pages.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
export const routes: Routes = [
  // Default route - redirect to home
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  
  // Public routes
  { 
    path: 'home', 
    loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent) 
  },
  { 
    path: 'menu', 
    loadComponent: () => import('./components/menu/menu.component').then(m => m.MenuComponent) 
  },
  { 
    path: 'about', 
    loadComponent: () => import('./components/about/about.component').then(m => m.AboutComponent) 
  },
  { 
    path: 'contact', 
    loadComponent: () => import('./components/contact/contact.component').then(m => m.ContactComponent) 
  },
  
  // Authentication routes
  { 
    path: 'login', 
    loadComponent: () => import('./components/auth/login/login.component').then(m => m.LoginComponent) 
  },
  { 
    path: 'register', 
    loadComponent: () => import('./components/auth/register/register.component').then(m => m.RegisterComponent) 
  },
  
  // User dashboard routes (protected)
  { 
    path: 'dashboard', 
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [] // Add auth guard here
  },
  { 
    path: 'profile', 
    loadComponent: () => import('./components/profile/profile.component').then(m => m.ProfileComponent),
    canActivate: [] // Add auth guard here
  },
  { 
    path: 'orders', 
    loadComponent: () => import('./components/orders/orders.component').then(m => m.OrdersComponent),
    canActivate: [] // Add auth guard here
  },
  { 
    path: 'reservations', 
    loadComponent: () => import('./components/reservations/reservations.component').then(m => m.ReservationsComponent),
    canActivate: [] // Add auth guard here
  },
  { 
    path: 'cart', 
    loadComponent: () => import('./components/cart/cart.component').then(m => m.CartComponent),
    canActivate: [] // Add auth guard here
  },
  
  // Admin routes (protected)
  { 
    path: 'admin', 
    loadComponent: () => import('./components/admin/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent),
    canActivate: [] // Add admin guard here
  },
  { 
    path: 'admin/menu', 
    loadComponent: () => import('./components/admin/menu-management/menu-management.component').then(m => m.MenuManagementComponent),
    canActivate: [] // Add admin guard here
  },
  { 
    path: 'admin/orders', 
    loadComponent: () => import('./components/admin/order-management/order-management.component').then(m => m.OrderManagementComponent),
    canActivate: [] // Add admin guard here
  },
  { 
    path: 'admin/reservations', 
    loadComponent: () => import('./components/admin/reservation-management/reservation-management.component').then(m => m.ReservationManagementComponent),
    canActivate: [] // Add admin guard here
  },
  { 
    path: 'admin/feedback', 
    loadComponent: () => import('./components/admin/feedback-management/feedback-management.component').then(m => m.FeedbackManagementComponent),
    canActivate: [] // Add admin guard here
  },
  { 
    path: 'admin/users', 
    loadComponent: () => import('./components/admin/user-management/user-management.component').then(m => m.UserManagementComponent),
    canActivate: [] // Add admin guard here
  },
  
  // Wildcard route - redirect to home for any unknown routes
  { path: '**', redirectTo: '/home' }
];
