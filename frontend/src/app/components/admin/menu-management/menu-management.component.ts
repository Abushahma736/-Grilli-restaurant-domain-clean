import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../services/api.service';

/**
 * Menu Management Component for Admin Panel
 * 
 * Provides comprehensive menu management functionality:
 * - View all menu items
 * - Add new menu items
 * - Edit existing menu items
 * - Delete menu items
 * - Manage categories and pricing
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Component({
  selector: 'app-menu-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="menu-management">
      <div class="container">
        <!-- Page Header -->
        <div class="page-header">
          <h1><i class="fas fa-utensils"></i> Menu Management</h1>
          <p>Manage restaurant menu items and categories</p>
        </div>

        <!-- Add New Item Button -->
        <div class="add-section">
          <button class="add-btn" (click)="openAddModal()">
            <i class="fas fa-plus"></i>
            Add New Menu Item
          </button>
        </div>

        <!-- Menu Items Grid -->
        <div class="menu-grid" *ngIf="menuItems.length > 0; else noItems">
          <div class="menu-card" *ngFor="let item of menuItems">
            <div class="card-image">
              <img [src]="item.imageUrl || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg=='" 
                   [alt]="item.name" 
                   (error)="onImageError($event)">
            </div>
            <div class="card-content">
              <h3>{{item.name}}</h3>
              <p class="description">{{item.description}}</p>
              <div class="card-details">
                <span class="category">{{getCategoryName(item.category)}}</span>
                <span class="price">₹{{formatPrice(item.price)}}</span>
              </div>
              <div class="card-actions">
                <button class="btn-sm btn-primary" (click)="viewItemDetails(item)">
                  <i class="fas fa-eye"></i>
                </button>
                <button class="btn-sm btn-warning" (click)="editItem(item)">
                  <i class="fas fa-edit"></i>
                </button>
                <button class="btn-sm btn-danger" (click)="deleteItem(item)">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        <ng-template #noItems>
          <div class="no-data">
            <i class="fas fa-utensils"></i>
            <p>No menu items found</p>
            <button class="btn btn-primary" (click)="openAddModal()">
              Add First Menu Item
            </button>
          </div>
        </ng-template>

        <!-- Add/Edit Modal -->
        <div class="modal" *ngIf="showModal" (click)="closeModal()">
          <div class="modal-content" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h2>{{isEditing ? 'Edit Menu Item' : 'Add New Menu Item'}}</h2>
              <button class="close-btn" (click)="closeModal()">
                <i class="fas fa-times"></i>
              </button>
            </div>
            
            <div class="modal-body">
              <form (ngSubmit)="saveItem()" #menuForm="ngForm">
                <div class="form-group">
                  <label for="name">Item Name *</label>
                  <input type="text" id="name" name="name" 
                         [(ngModel)]="currentItem.name" 
                         required 
                         class="form-control">
                </div>

                <div class="form-group">
                  <label for="description">Description *</label>
                  <textarea id="description" name="description" 
                            [(ngModel)]="currentItem.description" 
                            required 
                            rows="3"
                            class="form-control"></textarea>
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label for="category">Category *</label>
                    <select id="category" name="category" 
                            [(ngModel)]="currentItem.category" 
                            required 
                            class="form-control">
                      <option value="">Select Category</option>
                      <option value="Appetizers">Appetizers</option>
                      <option value="Main Course">Main Course</option>
                      <option value="Desserts">Desserts</option>
                      <option value="Beverages">Beverages</option>
                      <option value="Salads">Salads</option>
                      <option value="Soups">Soups</option>
                    </select>
                  </div>

                  <div class="form-group">
                    <label for="price">Price *</label>
                    <input type="number" id="price" name="price" 
                           [(ngModel)]="currentItem.price" 
                           required 
                           min="0" 
                           step="0.01"
                           class="form-control">
                  </div>
                </div>

                <div class="form-group">
                  <label for="imageUrl">Image URL</label>
                  <input type="url" id="imageUrl" name="imageUrl" 
                         [(ngModel)]="currentItem.imageUrl" 
                         class="form-control"
                         placeholder="https://example.com/image.jpg">
                </div>

                <div class="form-group">
                  <label for="isAvailable">
                    <input type="checkbox" id="isAvailable" name="isAvailable" 
                           [(ngModel)]="currentItem.isAvailable">
                    Available for Order
                  </label>
                </div>

                <div class="form-actions">
                  <button type="button" class="btn btn-secondary" (click)="closeModal()">
                    Cancel
                  </button>
                  <button type="submit" class="btn btn-primary" [disabled]="!menuForm.form.valid">
                    {{isEditing ? 'Update Item' : 'Add Item'}}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <!-- Item Details Modal -->
        <div class="modal" *ngIf="selectedItem" (click)="closeItemDetails()">
          <div class="modal-content" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h2>{{selectedItem.name}}</h2>
              <button class="close-btn" (click)="closeItemDetails()">
                <i class="fas fa-times"></i>
              </button>
            </div>
            
            <div class="modal-body">
              <div class="item-details">
                <div class="item-image">
                  <img [src]="selectedItem.imageUrl || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg=='" 
                       [alt]="selectedItem.name"
                       (error)="onImageError($event)">
                </div>
                <div class="item-info">
                  <div class="info-row">
                    <label>Name:</label>
                    <span>{{selectedItem.name}}</span>
                  </div>
                  <div class="info-row">
                    <label>Description:</label>
                    <span>{{selectedItem.description}}</span>
                  </div>
                  <div class="info-row">
                    <label>Category:</label>
                    <span>{{getCategoryName(selectedItem.category)}}</span>
                  </div>
                  <div class="info-row">
                    <label>Price:</label>
                    <span>₹{{formatPrice(selectedItem.price)}}</span>
                  </div>
                  <div class="info-row">
                    <label>Status:</label>
                    <span class="status-badge" [ngClass]="selectedItem.isAvailable ? 'available' : 'unavailable'">
                      {{selectedItem.isAvailable ? 'Available' : 'Unavailable'}}
                    </span>
                  </div>
                  <div class="info-row">
                    <label>Created:</label>
                    <span>{{formatDate(selectedItem.createdAt)}}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .menu-management {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 2rem 0;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
    }

    .page-header {
      text-align: center;
      margin-bottom: 2rem;
      color: white;
    }

    .page-header h1 {
      font-size: 2.5rem;
      margin-bottom: 0.5rem;
      font-weight: 700;
    }

    .page-header p {
      font-size: 1.1rem;
      opacity: 0.9;
    }

    .add-section {
      margin-bottom: 2rem;
      text-align: center;
    }

    .add-btn {
      background: linear-gradient(45deg, #28a745, #20c997);
      color: white;
      border: none;
      border-radius: 10px;
      padding: 1rem 2rem;
      font-size: 1rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
    }

    .add-btn:hover {
      transform: translateY(-3px);
      box-shadow: 0 10px 25px rgba(40, 167, 69, 0.3);
    }

    .menu-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 2rem;
    }

    .menu-card {
      background: white;
      border-radius: 15px;
      overflow: hidden;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
      transition: transform 0.3s ease;
    }

    .menu-card:hover {
      transform: translateY(-5px);
    }

    .card-image {
      height: 200px;
      overflow: hidden;
    }

    .card-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .card-content {
      padding: 1.5rem;
    }

    .card-content h3 {
      margin: 0 0 0.5rem 0;
      color: #333;
      font-size: 1.2rem;
    }

    .description {
      color: #666;
      margin-bottom: 1rem;
      font-size: 0.9rem;
      line-height: 1.4;
    }

    .card-details {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
    }

    .category {
      background: #e9ecef;
      color: #495057;
      padding: 0.25rem 0.75rem;
      border-radius: 15px;
      font-size: 0.8rem;
      font-weight: 500;
    }

    .price {
      font-size: 1.2rem;
      font-weight: 700;
      color: #28a745;
    }

    .card-actions {
      display: flex;
      gap: 0.5rem;
    }

    .btn-sm {
      padding: 0.5rem;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-size: 0.8rem;
      transition: all 0.3s ease;
    }

    .btn-primary {
      background: #007bff;
      color: white;
    }

    .btn-warning {
      background: #ffc107;
      color: #212529;
    }

    .btn-danger {
      background: #dc3545;
      color: white;
    }

    .btn-sm:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    }

    .no-data {
      text-align: center;
      padding: 4rem 2rem;
      background: white;
      border-radius: 15px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }

    .no-data i {
      font-size: 4rem;
      margin-bottom: 1rem;
      color: #ccc;
    }

    .no-data p {
      font-size: 1.2rem;
      color: #666;
      margin-bottom: 2rem;
    }

    .btn {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 500;
      transition: all 0.3s ease;
    }

    .btn-primary {
      background: #007bff;
      color: white;
    }

    .btn-secondary {
      background: #6c757d;
      color: white;
    }

    .modal {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    }

    .modal-content {
      background: white;
      border-radius: 15px;
      max-width: 600px;
      width: 90%;
      max-height: 80vh;
      overflow-y: auto;
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.5rem;
      border-bottom: 1px solid #eee;
    }

    .modal-header h2 {
      margin: 0;
      color: #333;
    }

    .close-btn {
      background: none;
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
      color: #666;
    }

    .modal-body {
      padding: 1.5rem;
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 600;
      color: #333;
    }

    .form-control {
      width: 100%;
      padding: 0.75rem;
      border: 2px solid #e9ecef;
      border-radius: 8px;
      font-size: 1rem;
      transition: border-color 0.3s ease;
    }

    .form-control:focus {
      outline: none;
      border-color: #667eea;
    }

    .form-group input[type="checkbox"] {
      margin-right: 0.5rem;
    }

    .form-actions {
      display: flex;
      gap: 1rem;
      justify-content: flex-end;
      margin-top: 2rem;
    }

    .item-details {
      display: grid;
      grid-template-columns: 200px 1fr;
      gap: 2rem;
    }

    .item-image img {
      width: 100%;
      height: 200px;
      object-fit: cover;
      border-radius: 10px;
    }

    .item-info {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .info-row {
      display: flex;
      flex-direction: column;
    }

    .info-row label {
      font-weight: 600;
      color: #333;
      margin-bottom: 0.25rem;
    }

    .info-row span {
      color: #666;
    }

    .status-badge {
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 500;
      text-transform: uppercase;
      width: fit-content;
    }

    .status-badge.available {
      background: #d4edda;
      color: #155724;
    }

    .status-badge.unavailable {
      background: #f8d7da;
      color: #721c24;
    }

    @media (max-width: 768px) {
      .menu-grid {
        grid-template-columns: 1fr;
      }
      
      .form-row {
        grid-template-columns: 1fr;
      }
      
      .form-actions {
        flex-direction: column;
      }
      
      .item-details {
        grid-template-columns: 1fr;
      }
      
      .card-actions {
        flex-wrap: wrap;
      }
    }
  `]
})
export class MenuManagementComponent implements OnInit {
  menuItems: any[] = [];
  showModal: boolean = false;
  isEditing: boolean = false;
  selectedItem: any = null;
  currentItem: any = {
    name: '',
    description: '',
    category: '',
    price: 0,
    imageUrl: '',
    isAvailable: true
  };

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadMenuItems();
  }

  loadMenuItems(): void {
    this.apiService.getMenuItems().subscribe({
      next: (items: any[]) => {
        // Transform items to handle category object and price
        this.menuItems = items.map(item => ({
          ...item,
          // Extract category name if category is an object
          categoryDisplay: this.getCategoryName(item.category),
          // Ensure price is a number
          price: typeof item.price === 'number' ? item.price : parseFloat(item.price) || 0
        }));
      },
      error: (error: any) => {
        console.error('Error loading menu items:', error);
        alert('Error loading menu items: ' + (error.error?.error || error.message || 'Unknown error'));
      }
    });
  }

  openAddModal(): void {
    this.isEditing = false;
    this.currentItem = {
      name: '',
      description: '',
      category: '',
      price: 0,
      imageUrl: '',
      isAvailable: true
    };
    this.showModal = true;
  }

  editItem(item: any): void {
    this.isEditing = true;
    // Extract category name if it's an object
    const categoryName = this.getCategoryName(item.category);
    // Ensure price is a number
    const price = typeof item.price === 'number' ? item.price : parseFloat(item.price) || 0;
    
    this.currentItem = {
      id: item.id,
      name: item.name || '',
      description: item.description || '',
      category: categoryName,
      price: price,
      imageUrl: item.imageUrl || '',
      isAvailable: item.isAvailable !== undefined ? item.isAvailable : true
    };
    this.showModal = true;
  }

  viewItemDetails(item: any): void {
    this.selectedItem = item;
  }

  closeModal(): void {
    this.showModal = false;
    this.currentItem = {
      name: '',
      description: '',
      category: '',
      price: 0,
      imageUrl: '',
      isAvailable: true
    };
  }

  closeItemDetails(): void {
    this.selectedItem = null;
  }

  saveItem(): void {
    // Validate category is selected
    console.log('Current item category:', this.currentItem.category);
    console.log('Current item:', this.currentItem);
    
    const categoryValue = typeof this.currentItem.category === 'string' 
      ? this.currentItem.category 
      : this.getCategoryName(this.currentItem.category);
    
    console.log('Category value after processing:', categoryValue);
    
    if (!categoryValue || categoryValue.trim() === '' || categoryValue === 'Select Category' || categoryValue === '') {
      alert('Please select a category. Category is required.');
      return;
    }
    
    // Prepare the data for API - ensure category is string, price is number, and isAvailable is boolean
    const menuItemData = {
      name: this.currentItem.name,
      description: this.currentItem.description,
      category: categoryValue.trim(),
      price: typeof this.currentItem.price === 'number' 
        ? this.currentItem.price 
        : parseFloat(this.currentItem.price) || 0,
      imageUrl: this.currentItem.imageUrl || '',
      // Explicitly convert to boolean - ensure it's always a proper boolean value (default to true)
      isAvailable: this.currentItem.isAvailable === false || this.currentItem.isAvailable === 'false' ? false : true
    };
    
    console.log('Menu item data being sent:', JSON.stringify(menuItemData, null, 2));

    if (this.isEditing) {
      this.apiService.updateMenuItem(this.currentItem.id, menuItemData).subscribe({
        next: (response: any) => {
          console.log('Update successful:', response);
          this.loadMenuItems();
          this.closeModal();
          alert('Menu item updated successfully!');
        },
        error: (error) => {
          console.error('Error updating menu item:', error);
          const errorMsg = error.error?.error || error.message || 'Unknown error';
          alert('Error updating menu item: ' + errorMsg);
        }
      });
    } else {
      this.apiService.createMenuItem(menuItemData).subscribe({
        next: (response: any) => {
          console.log('Create successful:', response);
          // Reload menu items after successful creation
          setTimeout(() => {
            this.loadMenuItems();
          }, 100);
          this.closeModal();
          alert('Menu item added successfully! It will now appear on the main website menu.');
        },
        error: (error) => {
          console.error('Error creating menu item:', error);
          console.error('Full error object:', JSON.stringify(error, null, 2));
          let errorMsg = 'Unknown error';
          if (error.error) {
            if (typeof error.error === 'string') {
              errorMsg = error.error;
            } else if (error.error.error) {
              errorMsg = error.error.error;
            } else if (error.error.message) {
              errorMsg = error.error.message;
            }
          } else if (error.message) {
            errorMsg = error.message;
          }
          alert('Error creating menu item:\n' + errorMsg + '\n\nPlease check backend logs for details.');
        }
      });
    }
  }

  deleteItem(item: any): void {
    if (confirm(`Are you sure you want to delete "${item.name}"?`)) {
      this.apiService.deleteMenuItem(item.id).subscribe({
        next: () => {
          this.loadMenuItems();
          alert('Menu item deleted successfully!');
        },
        error: (error) => {
          console.error('Error deleting menu item:', error);
          alert('Error deleting menu item');
        }
      });
    }
  }

  formatDate(dateString: string): string {
    if (!dateString) return '';
    return new Date(dateString).toLocaleString();
  }

  formatPrice(price: any): string {
    if (price === null || price === undefined) return '0.00';
    const numPrice = typeof price === 'number' ? price : parseFloat(price) || 0;
    return numPrice.toFixed(2);
  }

  getCategoryName(category: any): string {
    if (!category) return '';
    // If category is already a string, return it
    if (typeof category === 'string') return category;
    // If category is an object with a name property, return the name
    if (typeof category === 'object' && category.name) return category.name;
    // Fallback: try to convert to string
    return String(category);
  }

  onImageError(event: any): void {
    // Hide the image on error to prevent 404 errors
    event.target.style.display = 'none';
  }
}
