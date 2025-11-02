import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="orders-page">
      <div class="container">
        <h1>My Orders</h1>
        <p>Order history and tracking functionality will be implemented here.</p>
      </div>
    </div>
  `,
  styles: [`
    .orders-page {
      min-height: 100vh;
      padding: 2rem 0;
      background: var(--gray-100);
    }
    
    .orders-page h1 {
      text-align: center;
      margin-bottom: 2rem;
      color: var(--dark-color);
    }
    
    .orders-page p {
      text-align: center;
      color: var(--gray-600);
    }
  `]
})
export class OrdersComponent {
}
