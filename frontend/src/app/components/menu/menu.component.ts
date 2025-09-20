import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { MenuItem, Category } from '../../models/menu.model';

/**
 * Menu Component for Grilli Restaurant Management System
 * 
 * Displays the restaurant menu with categories and items.
 * Demonstrates Angular component with HTTP service integration.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="menu-page">
      <!-- Page Header -->
      <section class="page-header">
        <div class="container">
          <div class="header-content">
            <h1 class="page-title">Our Menu</h1>
            <p class="page-subtitle">
              Discover our delicious selection of dishes made with fresh ingredients
            </p>
          </div>
        </div>
      </section>
      
      <!-- Menu Categories -->
      <section class="menu-categories">
        <div class="container">
          <div class="category-filters">
            <button 
              class="filter-btn" 
              [class.active]="selectedCategory === null"
              (click)="selectCategory(null)">
              All Items
            </button>
            <button 
              *ngFor="let category of categories" 
              class="filter-btn"
              [class.active]="selectedCategory === category.id"
              (click)="selectCategory(category.id)">
              {{category.name}}
            </button>
          </div>
        </div>
      </section>
      
      <!-- Menu Items -->
      <section class="menu-items">
        <div class="container">
          <!-- Loading State -->
          <div class="loading" *ngIf="loading">
            <div class="spinner"></div>
            <p>Loading menu items...</p>
          </div>
          
          <!-- Error State -->
          <div class="error" *ngIf="error">
            <i class="fas fa-exclamation-triangle"></i>
            <p>{{error}}</p>
            <button class="btn btn-primary" (click)="loadMenuItems()">
              Try Again
            </button>
          </div>
          
          <!-- Menu Items Grid -->
          <div class="menu-grid" *ngIf="!loading && !error">
            <div class="menu-item-card" *ngFor="let item of filteredMenuItems">
              <div class="item-image">
                <img 
                  [src]="item.imageUrl || '/assets/images/default-food.jpg'" 
                  [alt]="item.name"
                  (error)="onImageError($event)">
                <div class="item-overlay">
                  <button class="btn btn-primary" (click)="addToCart(item)">
                    <i class="fas fa-plus"></i>
                    Add to Cart
                  </button>
                </div>
              </div>
              
              <div class="item-content">
                <div class="item-header">
                  <h4 class="item-name">{{item.name}}</h4>
                  <span class="item-price">${{item.price}}</span>
                </div>
                
                <p class="item-description">{{item.description}}</p>
                
                <div class="item-meta">
                  <div class="item-category">
                    <i class="fas fa-tag"></i>
                    {{item.category?.name}}
                  </div>
                  <div class="item-prep-time" *ngIf="item.preparationTime">
                    <i class="fas fa-clock"></i>
                    {{item.preparationTime}} min
                  </div>
                </div>
                
                <div class="item-badges">
                  <span class="badge featured" *ngIf="item.isFeatured">
                    <i class="fas fa-star"></i>
                    Featured
                  </span>
                  <span class="badge available" *ngIf="item.isAvailable">
                    <i class="fas fa-check"></i>
                    Available
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Empty State -->
          <div class="empty-state" *ngIf="!loading && !error && filteredMenuItems.length === 0">
            <i class="fas fa-utensils"></i>
            <h3>No items found</h3>
            <p>No menu items available for the selected category.</p>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .menu-page {
      min-height: 100vh;
    }
    
    /* Page Header */
    .page-header {
      background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
      color: var(--white);
      padding: 4rem 0;
      text-align: center;
    }
    
    .page-title {
      font-size: 3rem;
      font-weight: 700;
      margin-bottom: 1rem;
    }
    
    .page-subtitle {
      font-size: 1.25rem;
      opacity: 0.9;
      max-width: 600px;
      margin: 0 auto;
    }
    
    /* Category Filters */
    .menu-categories {
      padding: 2rem 0;
      background: var(--white);
      border-bottom: 1px solid var(--gray-200);
    }
    
    .category-filters {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
    }
    
    .filter-btn {
      padding: 0.75rem 1.5rem;
      border: 2px solid var(--primary-color);
      background: transparent;
      color: var(--primary-color);
      border-radius: 2rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    
    .filter-btn:hover,
    .filter-btn.active {
      background: var(--primary-color);
      color: var(--white);
    }
    
    /* Menu Items */
    .menu-items {
      padding: 4rem 0;
      background: var(--gray-100);
    }
    
    .loading {
      text-align: center;
      padding: 4rem 0;
    }
    
    .loading p {
      margin-top: 1rem;
      color: var(--gray-600);
    }
    
    .error {
      text-align: center;
      padding: 4rem 0;
      color: var(--danger-color);
    }
    
    .error i {
      font-size: 3rem;
      margin-bottom: 1rem;
    }
    
    .error p {
      margin-bottom: 2rem;
    }
    
    .menu-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 2rem;
    }
    
    .menu-item-card {
      background: var(--white);
      border-radius: 1rem;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
    }
    
    .menu-item-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
    }
    
    .item-image {
      position: relative;
      height: 250px;
      background: var(--gray-200);
      overflow: hidden;
    }
    
    .item-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }
    
    .menu-item-card:hover .item-image img {
      transform: scale(1.05);
    }
    
    .item-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: all 0.3s ease;
    }
    
    .menu-item-card:hover .item-overlay {
      opacity: 1;
    }
    
    .item-content {
      padding: 1.5rem;
    }
    
    .item-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 1rem;
    }
    
    .item-name {
      font-size: 1.25rem;
      font-weight: 600;
      color: var(--dark-color);
      margin: 0;
      flex: 1;
    }
    
    .item-price {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--primary-color);
      margin-left: 1rem;
    }
    
    .item-description {
      color: var(--gray-600);
      line-height: 1.6;
      margin-bottom: 1rem;
    }
    
    .item-meta {
      display: flex;
      gap: 1rem;
      margin-bottom: 1rem;
      font-size: 0.875rem;
      color: var(--gray-500);
    }
    
    .item-meta i {
      margin-right: 0.25rem;
      color: var(--primary-color);
    }
    
    .item-badges {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }
    
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      padding: 0.25rem 0.75rem;
      border-radius: 1rem;
      font-size: 0.75rem;
      font-weight: 500;
    }
    
    .badge.featured {
      background: var(--warning-color);
      color: var(--white);
    }
    
    .badge.available {
      background: var(--success-color);
      color: var(--white);
    }
    
    /* Empty State */
    .empty-state {
      text-align: center;
      padding: 4rem 0;
      color: var(--gray-500);
    }
    
    .empty-state i {
      font-size: 4rem;
      margin-bottom: 1rem;
      color: var(--gray-400);
    }
    
    .empty-state h3 {
      margin-bottom: 0.5rem;
      color: var(--gray-600);
    }
    
    /* Responsive Design */
    @media (max-width: 768px) {
      .page-title {
        font-size: 2rem;
      }
      
      .page-subtitle {
        font-size: 1rem;
      }
      
      .category-filters {
        flex-direction: column;
        align-items: center;
      }
      
      .filter-btn {
        width: 100%;
        max-width: 200px;
      }
      
      .menu-grid {
        grid-template-columns: 1fr;
      }
      
      .item-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
      }
      
      .item-price {
        margin-left: 0;
      }
    }
  `]
})
export class MenuComponent implements OnInit {
  menuItems: MenuItem[] = [];
  categories: Category[] = [];
  filteredMenuItems: MenuItem[] = [];
  selectedCategory: number | null = null;
  loading = true;
  error: string | null = null;
  
  constructor(private apiService: ApiService) {}
  
  ngOnInit(): void {
    this.loadMenuItems();
    this.loadCategories();
  }
  
  loadMenuItems(): void {
    this.loading = true;
    this.error = null;
    
    this.apiService.get<MenuItem[]>('/menu/available').subscribe({
      next: (items) => {
        this.menuItems = items;
        this.filteredMenuItems = items;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load menu items. Please try again.';
        this.loading = false;
        console.error('Error loading menu items:', err);
      }
    });
  }
  
  loadCategories(): void {
    this.apiService.get<Category[]>('/menu/categories').subscribe({
      next: (categories) => {
        this.categories = categories;
      },
      error: (err) => {
        console.error('Error loading categories:', err);
      }
    });
  }
  
  selectCategory(categoryId: number | null): void {
    this.selectedCategory = categoryId;
    
    if (categoryId === null) {
      this.filteredMenuItems = this.menuItems;
    } else {
      this.filteredMenuItems = this.menuItems.filter(item => 
        item.categoryId === categoryId || item.category?.id === categoryId
      );
    }
  }
  
  addToCart(item: MenuItem): void {
    // TODO: Implement cart functionality
    console.log('Adding to cart:', item);
    // This would integrate with a cart service
  }
  
  onImageError(event: any): void {
    event.target.src = '/assets/images/default-food.jpg';
  }
}
