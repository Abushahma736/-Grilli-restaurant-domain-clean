import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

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
            
            <div class="feature-card feature-highlight" (click)="openFeedbackForm()">
              <div class="feature-icon feature-icon-highlight">
                <i class="fas fa-star"></i>
              </div>
              <h3 class="feature-title">Share Your Experience</h3>
              <p class="feature-description">
                We value your feedback! Share your dining experience and help us serve you better.
              </p>
              <div class="feature-action">
                <span class="action-text">Give Feedback</span>
                <i class="fas fa-arrow-right"></i>
              </div>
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
                  <span class="item-price">{{ item.price | currency:'INR':'symbol':'1.2-2' }}</span>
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
      
      <!-- Floating Feedback Button -->
      <a (click)="openFeedbackForm()" class="floating-feedback-btn" title="Share Your Feedback">
        <i class="fas fa-comment-dots"></i>
        <span class="feedback-text">Feedback</span>
      </a>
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
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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
    
    .feature-card.feature-highlight {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: var(--white);
      cursor: pointer;
      border: 2px solid transparent;
      position: relative;
      overflow: hidden;
    }
    
    .feature-card.feature-highlight::before {
      content: '';
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
      transform: translate(-50%, -50%);
      transition: all 0.5s ease;
    }
    
    .feature-card.feature-highlight:hover::before {
      transform: translate(-30%, -30%) scale(1.2);
    }
    
    .feature-card.feature-highlight:hover {
      transform: translateY(-15px) scale(1.05);
      box-shadow: 0 15px 40px rgba(102, 126, 234, 0.5);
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
      position: relative;
      z-index: 1;
    }
    
    .feature-icon-highlight {
      background: rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(10px);
      animation: rotate-star 3s linear infinite;
    }
    
    @keyframes rotate-star {
      0%, 100% { transform: rotate(0deg) scale(1); }
      50% { transform: rotate(180deg) scale(1.1); }
    }
    
    .feature-title {
      font-size: 1.5rem;
      font-weight: 600;
      margin-bottom: 1rem;
      color: var(--dark-color);
      position: relative;
      z-index: 1;
    }
    
    .feature-highlight .feature-title {
      color: var(--white);
    }
    
    .feature-description {
      color: var(--gray-600);
      line-height: 1.6;
      position: relative;
      z-index: 1;
    }
    
    .feature-highlight .feature-description {
      color: rgba(255, 255, 255, 0.9);
    }
    
    .feature-action {
      margin-top: 1rem;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      font-weight: 600;
      color: var(--white);
      position: relative;
      z-index: 1;
    }
    
    .action-text {
      font-size: 1.1rem;
    }
    
    .feature-action i {
      transition: transform 0.3s ease;
    }
    
    .feature-highlight:hover .feature-action i {
      transform: translateX(5px);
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
    
    /* Floating Feedback Button */
    .floating-feedback-btn {
      position: fixed;
      bottom: 30px;
      right: 30px;
      z-index: 1000;
      background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
      color: var(--white);
      border-radius: 50px;
      padding: 15px 25px;
      display: flex;
      align-items: center;
      gap: 10px;
      box-shadow: 0 8px 25px rgba(255, 107, 53, 0.4);
      cursor: pointer;
      text-decoration: none;
      transition: all 0.3s ease;
      animation: pulse 2s infinite;
    }
    
    .floating-feedback-btn:hover {
      background: linear-gradient(135deg, #f7931e 0%, #ff6b35 100%);
      transform: translateY(-5px) scale(1.05);
      box-shadow: 0 12px 35px rgba(255, 107, 53, 0.6);
    }
    
    .floating-feedback-btn i {
      font-size: 1.5rem;
    }
    
    .feedback-text {
      font-size: 1rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    
    @keyframes pulse {
      0%, 100% {
        box-shadow: 0 8px 25px rgba(255, 107, 53, 0.4);
      }
      50% {
        box-shadow: 0 8px 35px rgba(255, 107, 53, 0.7);
      }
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
      
      .floating-feedback-btn {
        bottom: 20px;
        right: 20px;
        padding: 12px 20px;
      }
      
      .feedback-text {
        font-size: 0.9rem;
      }
      
      .floating-feedback-btn i {
        font-size: 1.3rem;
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
      imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop',
      rating: 5
    },
    {
      id: 2,
      name: 'Beef Tenderloin',
      description: 'Premium beef tenderloin with roasted vegetables and red wine sauce',
      price: 32.99,
      imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop',
      rating: 5
    },
    {
      id: 3,
      name: 'Vegetarian Pasta',
      description: 'Fresh pasta with seasonal vegetables in a creamy tomato sauce',
      price: 18.99,
      imageUrl: 'https://images.unsplash.com/photo-1458259227738-c98e5df8bcbb?w=400&h=300&fit=crop',
      rating: 4
    }
  ];

  constructor(private router: Router) {}

  /**
   * Navigate to the feedback page
   */
  openFeedbackForm(): void {
    this.router.navigate(['/feedback']);
  }
}
