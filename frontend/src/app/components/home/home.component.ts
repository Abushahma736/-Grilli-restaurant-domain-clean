import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

/**
 * Home Component for Grilli Restaurant Management System
 * 
 * Displays the main landing page with hero section, featured items, and call-to-action.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="home-page">
      <!-- Hero Section -->
      <section class="hero-section">
        <div class="hero-content">
          <div class="container">
            <div class="hero-text">
              <h1 class="hero-title">Welcome to Grilli Restaurant</h1>
              <p class="hero-subtitle">
                Experience the finest culinary delights with our authentic dishes, 
                made fresh daily with love and passion.
              </p>
              <div class="hero-actions">
                <a routerLink="/menu" class="btn btn-primary btn-lg">
                  <i class="fas fa-utensils"></i>
                  View Menu
                </a>
                <a routerLink="/reservations" class="btn btn-outline-primary btn-lg">
                  <i class="fas fa-calendar-alt"></i>
                  Make Reservation
                </a>
              </div>
            </div>
          </div>
        </div>
        <div class="hero-image">
          <div class="hero-overlay"></div>
        </div>
      </section>
      
      <!-- Features Section -->
      <section class="features-section">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">Why Choose Grilli Restaurant?</h2>
            <p class="section-subtitle">
              We provide exceptional dining experiences with the highest quality ingredients and service.
            </p>
          </div>
          
          <div class="features-grid">
            <div class="feature-card">
              <div class="feature-icon">
                <i class="fas fa-leaf"></i>
              </div>
              <h3 class="feature-title">Fresh Ingredients</h3>
              <p class="feature-description">
                We use only the freshest, locally sourced ingredients to ensure the best taste and quality.
              </p>
            </div>
            
            <div class="feature-card">
              <div class="feature-icon">
                <i class="fas fa-clock"></i>
              </div>
              <h3 class="feature-title">Quick Service</h3>
              <p class="feature-description">
                Fast and efficient service without compromising on quality. Your order is our priority.
              </p>
            </div>
            
            <div class="feature-card">
              <div class="feature-icon">
                <i class="fas fa-heart"></i>
              </div>
              <h3 class="feature-title">Made with Love</h3>
              <p class="feature-description">
                Every dish is prepared with passion and attention to detail by our experienced chefs.
              </p>
            </div>
            
            <div class="feature-card">
              <div class="feature-icon">
                <i class="fas fa-mobile-alt"></i>
              </div>
              <h3 class="feature-title">Easy Ordering</h3>
              <p class="feature-description">
                Order online, make reservations, and manage your account with our user-friendly platform.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Featured Menu Section -->
      <section class="featured-menu-section">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">Featured Dishes</h2>
            <p class="section-subtitle">
              Discover our most popular and delicious menu items.
            </p>
          </div>
          
          <div class="featured-items">
            <div class="menu-item-card" *ngFor="let item of featuredItems">
              <div class="item-image">
                <img [src]="item.imageUrl" [alt]="item.name" *ngIf="item.imageUrl">
                <div class="item-overlay">
                  <button class="btn btn-primary">
                    <i class="fas fa-plus"></i>
                    Add to Cart
                  </button>
                </div>
              </div>
              <div class="item-content">
                <h4 class="item-name">{{item.name}}</h4>
                <p class="item-description">{{item.description}}</p>
                <div class="item-footer">
                  <span class="item-price">${{item.price}}</span>
                  <div class="item-rating">
                    <i class="fas fa-star" *ngFor="let star of [1,2,3,4,5]"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="section-actions">
            <a routerLink="/menu" class="btn btn-primary btn-lg">
              View Full Menu
              <i class="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </section>
      
      <!-- CTA Section -->
      <section class="cta-section">
        <div class="container">
          <div class="cta-content">
            <h2 class="cta-title">Ready to Experience Great Food?</h2>
            <p class="cta-subtitle">
              Join thousands of satisfied customers and discover why Grilli Restaurant is the best choice for dining.
            </p>
            <div class="cta-actions">
              <a routerLink="/register" class="btn btn-primary btn-lg">
                <i class="fas fa-user-plus"></i>
                Create Account
              </a>
              <a routerLink="/reservations" class="btn btn-outline-primary btn-lg">
                <i class="fas fa-calendar-check"></i>
                Book Table
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .home-page {
      min-height: 100vh;
    }
    
    /* Hero Section */
    .hero-section {
      position: relative;
      height: 100vh;
      display: flex;
      align-items: center;
      background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
      overflow: hidden;
    }
    
    .hero-content {
      position: relative;
      z-index: 2;
      flex: 1;
    }
    
    .hero-text {
      max-width: 600px;
      color: var(--white);
    }
    
    .hero-title {
      font-size: 3.5rem;
      font-weight: 700;
      margin-bottom: 1.5rem;
      line-height: 1.2;
    }
    
    .hero-subtitle {
      font-size: 1.25rem;
      margin-bottom: 2rem;
      opacity: 0.9;
      line-height: 1.6;
    }
    
    .hero-actions {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }
    
    .hero-image {
      position: absolute;
      top: 0;
      right: 0;
      width: 50%;
      height: 100%;
      background: url('/assets/images/hero-bg.jpg') center/cover;
    }
    
    .hero-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(45deg, rgba(255, 107, 53, 0.8) 0%, rgba(229, 90, 43, 0.8) 100%);
    }
    
    /* Features Section */
    .features-section {
      padding: 5rem 0;
      background: var(--white);
    }
    
    .section-header {
      text-align: center;
      margin-bottom: 4rem;
    }
    
    .section-title {
      font-size: 2.5rem;
      font-weight: 600;
      margin-bottom: 1rem;
      color: var(--dark-color);
    }
    
    .section-subtitle {
      font-size: 1.125rem;
      color: var(--gray-600);
      max-width: 600px;
      margin: 0 auto;
    }
    
    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
    }
    
    .feature-card {
      text-align: center;
      padding: 2rem;
      border-radius: 1rem;
      background: var(--white);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
    }
    
    .feature-card:hover {
      transform: translateY(-10px);
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
    }
    
    .feature-icon {
      width: 80px;
      height: 80px;
      background: var(--primary-color);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 1.5rem;
      font-size: 2rem;
      color: var(--white);
    }
    
    .feature-title {
      font-size: 1.5rem;
      font-weight: 600;
      margin-bottom: 1rem;
      color: var(--dark-color);
    }
    
    .feature-description {
      color: var(--gray-600);
      line-height: 1.6;
    }
    
    /* Featured Menu Section */
    .featured-menu-section {
      padding: 5rem 0;
      background: var(--gray-100);
    }
    
    .featured-items {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      margin-bottom: 3rem;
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
      height: 200px;
      background: var(--gray-200);
      overflow: hidden;
    }
    
    .item-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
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
    
    .item-name {
      font-size: 1.25rem;
      font-weight: 600;
      margin-bottom: 0.5rem;
      color: var(--dark-color);
    }
    
    .item-description {
      color: var(--gray-600);
      margin-bottom: 1rem;
      line-height: 1.5;
    }
    
    .item-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .item-price {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--primary-color);
    }
    
    .item-rating {
      color: var(--warning-color);
    }
    
    .section-actions {
      text-align: center;
    }
    
    /* CTA Section */
    .cta-section {
      padding: 5rem 0;
      background: linear-gradient(135deg, var(--dark-color) 0%, var(--secondary-color) 100%);
      color: var(--white);
    }
    
    .cta-content {
      text-align: center;
      max-width: 600px;
      margin: 0 auto;
    }
    
    .cta-title {
      font-size: 2.5rem;
      font-weight: 600;
      margin-bottom: 1rem;
    }
    
    .cta-subtitle {
      font-size: 1.125rem;
      margin-bottom: 2rem;
      opacity: 0.9;
    }
    
    .cta-actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
    }
    
    /* Button Styles */
    .btn-lg {
      padding: 1rem 2rem;
      font-size: 1.125rem;
      border-radius: 0.75rem;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      text-decoration: none;
      transition: all 0.3s ease;
    }
    
    /* Responsive Design */
    @media (max-width: 768px) {
      .hero-title {
        font-size: 2.5rem;
      }
      
      .hero-subtitle {
        font-size: 1rem;
      }
      
      .hero-actions {
        flex-direction: column;
      }
      
      .hero-image {
        width: 100%;
        height: 50%;
        top: 50%;
      }
      
      .section-title {
        font-size: 2rem;
      }
      
      .features-grid {
        grid-template-columns: 1fr;
      }
      
      .featured-items {
        grid-template-columns: 1fr;
      }
      
      .cta-title {
        font-size: 2rem;
      }
      
      .cta-actions {
        flex-direction: column;
        align-items: center;
      }
    }
  `]
})
export class HomeComponent {
  featuredItems = [
    {
      id: 1,
      name: 'Grilled Salmon',
      description: 'Fresh Atlantic salmon grilled to perfection with herbs and lemon',
      price: 24.99,
      imageUrl: '/assets/images/salmon.jpg',
      rating: 5
    },
    {
      id: 2,
      name: 'Beef Tenderloin',
      description: 'Premium beef tenderloin with roasted vegetables and red wine sauce',
      price: 32.99,
      imageUrl: '/assets/images/beef.jpg',
      rating: 5
    },
    {
      id: 3,
      name: 'Vegetarian Pasta',
      description: 'Fresh pasta with seasonal vegetables in a creamy tomato sauce',
      price: 18.99,
      imageUrl: '/assets/images/pasta.jpg',
      rating: 4
    }
  ];
}
