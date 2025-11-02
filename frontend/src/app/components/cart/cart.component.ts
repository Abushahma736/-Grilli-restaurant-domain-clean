import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService, CartItem } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { Subscription } from 'rxjs';

/**
 * Cart Component for Grilli Restaurant Management System
 * 
 * Displays cart items, allows quantity updates, and handles order placement.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit, OnDestroy {
  cartItems: CartItem[] = [];
  subtotal = 0;
  tax = 0;
  total = 0;
  isPlacingOrder = false;
  showCustomerForm = false;
  
  // Customer form fields
  customerName = '';
  tableNumber = '';
  contactPhone = '';
  specialInstructions = '';
  
  private cartSubscription: Subscription | undefined;

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Subscribe to cart changes
    this.cartSubscription = this.cartService.getCartItems().subscribe(items => {
      this.cartItems = items;
      this.calculateTotals();
    });
  }

  ngOnDestroy(): void {
    if (this.cartSubscription) {
      this.cartSubscription.unsubscribe();
    }
  }

  calculateTotals(): void {
    this.subtotal = this.cartService.getTotalAmount();
    this.tax = this.subtotal * 0.1; // 10% tax
    this.total = this.subtotal + this.tax;
  }

  updateQuantity(itemId: number, quantity: number): void {
    this.cartService.updateQuantity(itemId, quantity);
  }

  updateQuantityFromInput(itemId: number, event: any): void {
    const quantity = parseInt(event?.value || 1);
    this.updateQuantity(itemId, quantity);
  }

  removeItem(itemId: number): void {
    this.cartService.removeItem(itemId);
  }

  placeOrder(): void {
    if (this.cartItems.length === 0) {
      alert('❌ Your cart is empty!');
      return;
    }

    // Show customer form first
    this.showCustomerForm = true;
  }

  async confirmOrder(): Promise<void> {
    if (!this.customerName.trim() || !this.tableNumber.trim() || !this.contactPhone.trim()) {
      alert('❌ Please fill in all required fields (Customer Name, Table Number, and Contact Phone)');
      return;
    }

    this.isPlacingOrder = true;

    try {
      const orderData = {
        customerName: this.customerName,
        tableNumber: this.tableNumber,
        contactPhone: this.contactPhone,
        deliveryAddress: `${this.tableNumber} - Restaurant`,
        specialInstructions: this.specialInstructions,
        orderItems: this.cartItems.map(item => ({
          menuItemId: item.id,
          quantity: item.quantity,
          specialInstructions: ''
        }))
      };

      // Use real API to place order
      this.orderService.createOrder(orderData).subscribe({
        next: (response) => {
          this.isPlacingOrder = false;
          this.showCustomerForm = false;
          
          // Clear cart after successful order
          this.cartService.clearCart();
          
          alert(`✅ Order placed successfully!\nOrder ID: ${response.id}\nTotal: $${response.totalAmount.toFixed(2)}\nTable: ${response.tableNumber}\nThank you for choosing Grilli Restaurant!`);
          
          // Navigate to confirmation or home
          this.router.navigate(['/dashboard']);
        },
        error: (error) => {
          this.isPlacingOrder = false;
          console.error('Order error:', error);
          
          alert('❌ Failed to place order: ' + (error.error?.message || error.message || 'Unknown error'));
        }
      });
    } catch (error) {
      this.isPlacingOrder = false;
      console.error('Order placement error:', error);
      alert('❌ Error placing order. Please try again.');
    }
  }

  cancelOrder(): void {
    this.showCustomerForm = false;
    this.customerName = '';
    this.tableNumber = '';
    this.contactPhone = '';
    this.specialInstructions = '';
  }

  goBack(): void {
    this.router.navigate(['/menu']);
  }

  goToMenu(): void {
    this.router.navigate(['/menu']);
  }

  onImageError(event: any): void {
    event.target.src = 'https://via.placeholder.com/400x300/cccccc/666666?text=No+Image';
  }
}