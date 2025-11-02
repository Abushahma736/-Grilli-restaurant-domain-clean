import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { User } from '../../dto/auth.dto';
import { Subscription } from 'rxjs';

/**
 * Header Component for Grilli Restaurant Management System
 * 
 * Provides the main navigation header with logo, menu items, and user actions.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="navbar fixed-top">
      <div class="container">
        <div class="navbar-content">
          <!-- Logo and Brand -->
          <a class="navbar-brand" routerLink="/home">
            <i class="fas fa-utensils"></i>
            Grilli Restaurant
          </a>
          
          <!-- Mobile Menu Toggle -->
          <button 
            class="mobile-menu-toggle"
            (click)="toggleMobileMenu()"
            [class.active]="isMobileMenuOpen">
            <span></span>
            <span></span>
            <span></span>
          </button>
          
          <!-- Navigation Menu -->
          <nav class="navbar-nav" [class.active]="isMobileMenuOpen">
            <a class="nav-link" routerLink="/home" routerLinkActive="active">Home</a>
            <a class="nav-link" routerLink="/menu" routerLinkActive="active">Menu</a>
            <a class="nav-link" routerLink="/about" routerLinkActive="active">About</a>
            <a class="nav-link" routerLink="/contact" routerLinkActive="active">Contact</a>
          </nav>
          
          <!-- User Actions -->
          <div class="user-actions" [class.active]="isMobileMenuOpen">
            <!-- Cart Icon -->
            <a class="nav-link cart-link" routerLink="/cart">
              <i class="fas fa-shopping-cart"></i>
              <span class="cart-count">{{cartItemCount}}</span>
            </a>
            
            <!-- Admin Panel Access -->
            <div class="admin-access" *ngIf="isAdmin">
              <a class="btn btn-warning" routerLink="/admin/dashboard">
                <i class="fas fa-cog"></i> Admin Panel
              </a>
            </div>
            
            <!-- Authentication Actions -->
            <div class="auth-actions" *ngIf="!isAuthenticated">
              <a class="btn btn-outline-primary" routerLink="/login">Login</a>
              <a class="btn btn-primary" routerLink="/register">Register</a>
            </div>
            
            <!-- User Menu -->
            <div class="user-menu" *ngIf="isAuthenticated">
              <div class="dropdown">
                <button class="dropdown-toggle" (click)="toggleUserMenu()">
                  <i class="fas fa-user"></i>
                  {{userName}}
                  <i class="fas fa-chevron-down"></i>
                </button>
                <div class="dropdown-menu" [class.show]="isUserMenuOpen">
                  <a class="dropdown-item" routerLink="/dashboard">
                    <i class="fas fa-tachometer-alt"></i> Dashboard
                  </a>
                  <a class="dropdown-item" routerLink="/profile">
                    <i class="fas fa-user-edit"></i> Profile
                  </a>
                  <a class="dropdown-item" routerLink="/orders">
                    <i class="fas fa-receipt"></i> My Orders
                  </a>
                  <a class="dropdown-item" routerLink="/reservations">
                    <i class="fas fa-calendar-alt"></i> Reservations
                  </a>
                  <div class="dropdown-divider" *ngIf="isAdmin"></div>
                  <a class="dropdown-item admin-link" routerLink="/admin/dashboard" *ngIf="isAdmin">
                    <i class="fas fa-cog"></i> Admin Panel
                  </a>
                  <div class="dropdown-divider"></div>
                  <a class="dropdown-item" (click)="logout()">
                    <i class="fas fa-sign-out-alt"></i> Logout
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .navbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      background: var(--white);
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
    }
    
    .navbar-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1rem 0;
    }
    
    .navbar-brand {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--primary-color);
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    
    .navbar-brand i {
      font-size: 1.8rem;
    }
    
    .navbar-nav {
      display: flex;
      align-items: center;
      gap: 2rem;
    }
    
    .nav-link {
      color: var(--dark-color);
      text-decoration: none;
      font-weight: 500;
      padding: 0.5rem 1rem;
      border-radius: 0.5rem;
      transition: all 0.3s ease;
      position: relative;
    }
    
    .nav-link:hover,
    .nav-link.active {
      color: var(--primary-color);
      background-color: var(--gray-100);
    }
    
    .user-actions {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    
    .cart-link {
      position: relative;
      padding: 0.5rem;
    }
    
    .cart-count {
      position: absolute;
      top: -5px;
      right: -5px;
      background: var(--primary-color);
      color: var(--white);
      border-radius: 50%;
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.75rem;
      font-weight: 600;
    }
    
    .admin-access {
      margin-right: 1rem;
    }

    .btn-warning {
      background: #f39c12;
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 0.5rem;
      font-size: 0.9rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
    }

    .btn-warning:hover {
      background: #e67e22;
      transform: translateY(-2px);
    }

    .auth-actions {
      display: flex;
      gap: 0.5rem;
    }
    
    .user-menu {
      position: relative;
    }
    
    .dropdown-toggle {
      background: none;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 0.5rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--dark-color);
      font-weight: 500;
      transition: all 0.3s ease;
    }
    
    .dropdown-toggle:hover {
      background-color: var(--gray-100);
    }
    
    .dropdown-menu {
      position: absolute;
      top: 100%;
      right: 0;
      background: var(--white);
      border-radius: 0.5rem;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
      min-width: 200px;
      opacity: 0;
      visibility: hidden;
      transform: translateY(-10px);
      transition: all 0.3s ease;
      z-index: 1001;
    }
    
    .dropdown-menu.show {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }
    
    .dropdown-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem 1rem;
      color: var(--dark-color);
      text-decoration: none;
      transition: all 0.3s ease;
      border: none;
      background: none;
      width: 100%;
      text-align: left;
    }
    
    .dropdown-item:hover {
      background-color: var(--gray-100);
      color: var(--primary-color);
    }
    
    .dropdown-item.admin-link {
      color: var(--warning-color);
    }
    
    .dropdown-divider {
      height: 1px;
      background-color: var(--gray-200);
      margin: 0.5rem 0;
    }
    
    .mobile-menu-toggle {
      display: none;
      flex-direction: column;
      background: none;
      border: none;
      cursor: pointer;
      padding: 0.5rem;
    }
    
    .mobile-menu-toggle span {
      width: 25px;
      height: 3px;
      background: var(--dark-color);
      margin: 3px 0;
      transition: 0.3s;
      border-radius: 2px;
    }
    
    .mobile-menu-toggle.active span:nth-child(1) {
      transform: rotate(-45deg) translate(-5px, 6px);
    }
    
    .mobile-menu-toggle.active span:nth-child(2) {
      opacity: 0;
    }
    
    .mobile-menu-toggle.active span:nth-child(3) {
      transform: rotate(45deg) translate(-5px, -6px);
    }
    
    @media (max-width: 768px) {
      .mobile-menu-toggle {
        display: flex;
      }
      
      .navbar-nav,
      .user-actions {
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: var(--white);
        flex-direction: column;
        padding: 1rem;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        opacity: 0;
        visibility: hidden;
        transform: translateY(-10px);
        transition: all 0.3s ease;
      }
      
      .navbar-nav.active,
      .user-actions.active {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
      }
      
      .dropdown-menu {
        position: static;
        box-shadow: none;
        background: var(--gray-100);
        margin-top: 0.5rem;
      }
    }
  `]
})
export class HeaderComponent implements OnInit, OnDestroy {
  isMobileMenuOpen = false;
  isUserMenuOpen = false;
  isAuthenticated = false;
  isAdmin = false;
  userName = '';
  cartItemCount = 0;
  currentUser: User | null = null;
  private cartSubscription: Subscription | undefined;
  private authSubscription: Subscription | undefined;
  
  constructor(
    private router: Router,
    private cartService: CartService,
    private authService: AuthService
  ) {}
  
  ngOnInit(): void {
    // Subscribe to cart changes to update count
    this.cartSubscription = this.cartService.getCartCount().subscribe(count => {
      this.cartItemCount = count;
    });
    
    // Subscribe to authentication state changes
    this.authSubscription = this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      this.isAuthenticated = this.authService.isAuthenticated();
      this.isAdmin = this.authService.isAdmin();
      this.userName = user ? `${user.firstName} ${user.lastName}` : '';
    });
  }
  
  ngOnDestroy(): void {
    if (this.cartSubscription) {
      this.cartSubscription.unsubscribe();
    }
    if (this.authSubscription) {
      this.authSubscription.unsubscribe();
    }
  }
  
  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }
  
  toggleUserMenu(): void {
    this.isUserMenuOpen = !this.isUserMenuOpen;
  }
  
  logout(): void {
    this.authService.logout();
    this.isMobileMenuOpen = false;
    this.isUserMenuOpen = false;
    this.router.navigate(['/home']);
  }
}
