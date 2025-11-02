import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { AdminGuard } from './guards/admin.guard';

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
    path: 'cart', 
    loadComponent: () => import('./components/cart/cart.component').then(m => m.CartComponent) 
  },
  { 
    path: 'about', 
    loadComponent: () => import('./components/about/about.component').then(m => m.AboutComponent) 
  },
  { 
    path: 'contact', 
    loadComponent: () => import('./components/contact/contact.component').then(m => m.ContactComponent) 
  },
  { 
    path: 'feedback', 
    loadComponent: () => import('./components/feedback/feedback.component').then(m => m.FeedbackComponent) 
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
  
  // Admin login route (separate from regular login)
  { 
    path: 'admin/login', 
    loadComponent: () => import('./components/admin/admin-login/admin-login.component').then(m => m.AdminLoginComponent) 
  },
  
  // User dashboard routes (protected)
  { 
    path: 'dashboard', 
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'profile', 
    loadComponent: () => import('./components/profile/profile.component').then(m => m.ProfileComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'orders', 
    loadComponent: () => import('./components/orders/orders.component').then(m => m.OrdersComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'reservations', 
    loadComponent: () => import('./components/reservations/reservations.component').then(m => m.ReservationsComponent),
    canActivate: [AuthGuard]
  },
  
  // Admin routes (direct access - no authentication required)
  { 
    path: 'admin', 
    redirectTo: '/admin/dashboard',
    pathMatch: 'full'
  },
  { 
    path: 'admin/dashboard', 
    loadComponent: () => import('./components/admin/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent),
    canActivate: [AdminGuard]
  },
  { 
    path: 'admin/menu', 
    loadComponent: () => import('./components/admin/menu-management/menu-management.component').then(m => m.MenuManagementComponent),
    canActivate: [AdminGuard]
  },
  { 
    path: 'admin/orders', 
    loadComponent: () => import('./components/admin/order-management/order-management.component').then(m => m.OrderManagementComponent),
    canActivate: [AdminGuard]
  },
  { 
    path: 'admin/reservations', 
    loadComponent: () => import('./components/admin/reservation-management/reservation-management.component').then(m => m.ReservationManagementComponent),
    canActivate: [AdminGuard]
  },
  { 
    path: 'admin/users', 
    loadComponent: () => import('./components/admin/user-management/user-management.component').then(m => m.UserManagementComponent),
    canActivate: [AdminGuard]
  },
  { 
    path: 'admin/feedback', 
    loadComponent: () => import('./components/admin/feedback-management/feedback-management.component').then(m => m.FeedbackManagementComponent),
    canActivate: [AdminGuard]
  },
  
  // Wildcard route - redirect to home for any unknown routes
  { path: '**', redirectTo: '/home' }
];
