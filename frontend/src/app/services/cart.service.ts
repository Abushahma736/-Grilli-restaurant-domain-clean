import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: CartItem[] = [];
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  private totalSubject = new BehaviorSubject<number>(0);

  constructor() {
    this.loadCartFromStorage();
  }

  // Get cart items as observable
  getCartItems(): Observable<CartItem[]> {
    return this.cartSubject.asObservable();
  }

  // Get total amount as observable
  getTotal(): Observable<number> {
    return this.totalSubject.asObservable();
  }

  // Get cart count for badge
  getCartCount(): Observable<number> {
    return new BehaviorSubject(this.cartItems.length);
  }

  // Add item to cart
  addItem(item: any): void {
    const existingItem = this.cartItems.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.cartItems.push({
        id: item.id,
        name: item.name,
        price: item.price,
        imageUrl: item.imageUrl,
        quantity: 1
      });
    }
    
    this.updateCart();
    this.showAddedMessage(item.name);
  }

  // Remove item from cart
  removeItem(itemId: number): void {
    const index = this.cartItems.findIndex(item => item.id === itemId);
    if (index > -1) {
      this.cartItems.splice(index, 1);
      this.updateCart();
    }
  }

  // Update item quantity
  updateQuantity(itemId: number, quantity: number): void {
    const item = this.cartItems.find(cartItem => cartItem.id === itemId);
    if (item) {
      if (quantity <= 0) {
        this.removeItem(itemId);
      } else {
        item.quantity = quantity;
        this.updateCart();
      }
    }
  }

  // Clear entire cart
  clearCart(): void {
    this.cartItems = [];
    this.updateCart();
  }

  // Get current cart items (synchronous)
  getCurrentCart(): CartItem[] {
    return [...this.cartItems];
  }

  // Calculate total amount
  getTotalAmount(): number {
    return this.cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  // Private method to update cart state and save to storage
  private updateCart(): void {
    this.cartSubject.next([...this.cartItems]);
    this.totalSubject.next(this.getTotalAmount());
    this.saveCartToStorage();
  }

  // Save cart to localStorage
  private saveCartToStorage(): void {
    localStorage.setItem('grilli_cart', JSON.stringify(this.cartItems));
  }

  // Load cart from localStorage
  private loadCartFromStorage(): void {
    const savedCart = localStorage.getItem('grilli_cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        // Ensure it's an array before assigning
        this.cartItems = Array.isArray(parsedCart) ? parsedCart : [];
        this.updateCart();
      } catch (error) {
        console.error('Error parsing cart from storage:', error);
        this.cartItems = [];
        this.updateCart();
      }
    }
  }

  // Show added message
  private showAddedMessage(itemName: string): void {
    // Visual feedback for adding item
    console.log(`✅ ${itemName} added to cart!`);
  }
}