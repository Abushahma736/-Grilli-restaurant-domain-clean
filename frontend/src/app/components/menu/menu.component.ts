import { Component, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { MockApiService } from '../../services/mock-api.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit, AfterViewInit, OnDestroy {
  menuItems: any[] = [];
  categories: any[] = [];
  selectedCategory: string = '';
  isLoading = false;
  private routerSubscription?: Subscription;
  // Visible placeholder (darker) rendered locally with an icon-like text
  defaultImage = "data:image/svg+xml;utf8,"
    + encodeURIComponent(
      "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300' width='400' height='300'>"
      + "<rect width='400' height='300' fill='%23adb5bd'/>"
      + "<circle cx='200' cy='130' r='45' fill='%23dee2e6' stroke='%23333' stroke-width='4'/>"
      + "<rect x='140' y='170' width='120' height='14' rx='7' fill='%23333'/>"
      + "<text x='200' y='260' text-anchor='middle' fill='%23333' font-family='Arial' font-size='20'>No Image</text>"
      + "</svg>"
    );

  constructor(
    private apiService: ApiService, 
    private mockApi: MockApiService,
    private cartService: CartService,
    private router: Router
  ) {
    // Reload menu items when navigating to menu page
    this.routerSubscription = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      if (event.url === '/menu' || event.urlAfterRedirects === '/menu') {
        console.log('Navigation to menu page detected, reloading items...');
        this.loadMenuItems();
      }
    });
  }

  ngOnDestroy() {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }

  ngOnInit() {
    this.loadMenuItems();
    this.loadCategories();
  }

  // Reload menu items when component is activated
  ngAfterViewInit() {
    // Reload after a short delay to ensure backend data is ready
    setTimeout(() => {
      this.loadMenuItems();
    }, 500);
  }

  loadMenuItems() {
    this.isLoading = true;
    
    console.log('Loading menu items from backend...');
    
    // Use actual backend API
    this.apiService.getMenuItemsPublic().subscribe({
      next: (response: any) => {
        console.log('Menu items response:', response);
        if (Array.isArray(response)) {
          this.menuItems = response.map((item: any) => ({
            ...item,
            isAvailable: item.isAvailable !== false, // Use actual value or default to true
            category: item.category || 'Uncategorized'
          }));
          console.log('Loaded menu items:', this.menuItems.length, 'items');
        } else if (response.success && response.data) {
          this.menuItems = response.data.map((item: any) => ({
            ...item,
            isAvailable: item.isAvailable !== false,
            category: item.category || 'Uncategorized'
          }));
          console.log('Loaded menu items from data:', this.menuItems.length, 'items');
        } else {
          // Fallback to sample data if response format is different
          this.menuItems = Array.isArray(response) ? response.map((item: any) => ({
            ...item,
            isAvailable: item.isAvailable !== false,
            category: item.category || 'Uncategorized'
          })) : [];
          console.log('Using fallback menu items:', this.menuItems.length, 'items');
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading menu items:', error);
        // Fallback to sample data - all items are available
        this.menuItems = [
          {
            id: 1,
            name: 'Grilled Chicken',
            description: 'Tender grilled chicken with herbs and spices',
            price: 15.99,
            imageUrl: 'https://placehold.co/400x300/28a745/ffffff?text=Grilled+Chicken',
            category: 'Main Course',
            isAvailable: true,
            isFeatured: true
          },
          {
            id: 2,
            name: 'Caesar Salad',
            description: 'Fresh romaine lettuce with caesar dressing',
            price: 8.99,
            imageUrl: 'https://placehold.co/400x300/17a2b8/ffffff?text=Caesar+Salad',
            category: 'Starters',
            isAvailable: true,
            isFeatured: false
          },
          {
            id: 3,
            name: 'Chocolate Cake',
            description: 'Rich chocolate cake with chocolate frosting',
            price: 6.99,
            imageUrl: 'https://placehold.co/400x300/6f42c1/ffffff?text=Chocolate+Cake',
            category: 'Desserts',
            isAvailable: true,
            isFeatured: true
          },
          {
            id: 4,
            name: 'Margherita Pizza',
            description: 'Classic pizza with tomato, mozzarella, and basil',
            price: 12.99,
            imageUrl: 'https://placehold.co/400x300/dc3545/ffffff?text=Margherita+Pizza',
            category: 'Main Course',
            isAvailable: true,
            isFeatured: false
          },
          {
            id: 5,
            name: 'Beef Steak',
            description: 'Premium beef steak cooked to perfection',
            price: 24.99,
            imageUrl: 'https://placehold.co/400x300/8b4513/ffffff?text=Beef+Steak',
            category: 'Main Course',
            isAvailable: true,
            isFeatured: true
          },
          {
            id: 6,
            name: 'Fresh Orange Juice',
            description: 'Freshly squeezed orange juice',
            price: 4.99,
            imageUrl: 'https://placehold.co/400x300/ff8c00/ffffff?text=Orange+Juice',
            category: 'Beverages',
            isAvailable: true,
            isFeatured: false
          }
        ];
        this.isLoading = false;
      }
    });
  }

  loadCategories() {
    // Sample categories
    this.categories = [
      { name: 'All', id: 'all' },
      { name: 'Starters', id: 'starters' },
      { name: 'Main Course', id: 'main' },
      { name: 'Desserts', id: 'desserts' },
      { name: 'Beverages', id: 'beverages' }
    ];
  }

  filterByCategory(category: string) {
    this.selectedCategory = category;
  }

  getFilteredItems() {
    if (!this.selectedCategory || this.selectedCategory === 'all') {
      return this.menuItems;
    }
    return this.menuItems.filter(item => item.category.toLowerCase() === this.selectedCategory.toLowerCase());
  }

  onImageError(event: any): void {
    // Prevent any infinite loop and set safe inline placeholder
    try { event.target.onerror = null; } catch {}
    event.target.src = this.defaultImage;
  }

  addToOrder(item: any): void {
    if (item.isAvailable) {
      // Add item to cart using cart service
      this.cartService.addItem(item);
      
      // Show success message
      alert(`✅ "${item.name}" added to cart! Check your cart to place order.`);
    } else {
      alert('❌ Item is not available');
    }
  }
}