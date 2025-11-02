import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

/**
 * Footer Component for Grilli Restaurant Management System
 * 
 * Provides the main footer with contact information, links, and social media.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <!-- Restaurant Info -->
          <div class="footer-section">
            <div class="footer-brand">
              <i class="fas fa-utensils"></i>
              <h3>Grilli Restaurant</h3>
            </div>
            <p class="footer-description">
              Experience the finest culinary delights at Grilli Restaurant. 
              We serve fresh, authentic dishes made with love and passion.
            </p>
            <div class="social-links">
              <a href="#" class="social-link" title="Facebook">
                <i class="fab fa-facebook-f"></i>
              </a>
              <a href="#" class="social-link" title="Instagram">
                <i class="fab fa-instagram"></i>
              </a>
              <a href="#" class="social-link" title="Twitter">
                <i class="fab fa-twitter"></i>
              </a>
              <a href="#" class="social-link" title="LinkedIn">
                <i class="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>
          
          <!-- Quick Links -->
          <div class="footer-section">
            <h4 class="footer-title">Quick Links</h4>
            <ul class="footer-links">
              <li><a routerLink="/home">Home</a></li>
              <li><a routerLink="/menu">Menu</a></li>
              <li><a routerLink="/about">About Us</a></li>
              <li><a routerLink="/contact">Contact</a></li>
              <li><a routerLink="/reservations">Reservations</a></li>
            </ul>
          </div>
          
          <!-- Customer Service -->
          <div class="footer-section">
            <h4 class="footer-title">Customer Service</h4>
            <ul class="footer-links">
              <li><a routerLink="/dashboard">My Account</a></li>
              <li><a routerLink="/orders">Order History</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
          
          <!-- Contact Info -->
          <div class="footer-section">
            <h4 class="footer-title">Contact Info</h4>
            <div class="contact-info">
              <div class="contact-item">
                <i class="fas fa-map-marker-alt"></i>
                <span>123 Restaurant Street<br>Food City, FC 12345</span>
              </div>
              <div class="contact-item">
                <i class="fas fa-phone"></i>
                <span>+1 (555) 123-4567</span>
              </div>
              <div class="contact-item">
                <i class="fas fa-envelope"></i>
                <span>info&#64;grilli-restaurant.com</span>
              </div>
              <div class="contact-item">
                <i class="fas fa-clock"></i>
                <span>Mon-Sun: 11:00 AM - 10:00 PM</span>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Footer Bottom -->
        <div class="footer-bottom">
          <div class="footer-bottom-content">
            <p class="copyright">
              &copy; {{currentYear}} Grilli Restaurant Management System. All rights reserved.
            </p>
            <p class="developed-by">
              Developed with <i class="fas fa-heart"></i> using Spring Boot & Angular
            </p>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: linear-gradient(135deg, var(--dark-color) 0%, var(--secondary-color) 100%);
      color: var(--white);
      padding: 3rem 0 1rem;
      margin-top: auto;
    }
    
    .footer-content {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1.5fr;
      gap: 3rem;
      margin-bottom: 2rem;
    }
    
    .footer-section h4.footer-title {
      color: var(--primary-color);
      margin-bottom: 1.5rem;
      font-size: 1.2rem;
      font-weight: 600;
    }
    
    .footer-brand {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1rem;
    }
    
    .footer-brand i {
      font-size: 2rem;
      color: var(--primary-color);
    }
    
    .footer-brand h3 {
      color: var(--primary-color);
      margin: 0;
      font-size: 1.5rem;
      font-weight: 700;
    }
    
    .footer-description {
      color: var(--gray-300);
      line-height: 1.6;
      margin-bottom: 1.5rem;
    }
    
    .social-links {
      display: flex;
      gap: 1rem;
    }
    
    .social-link {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      background: var(--primary-color);
      color: var(--white);
      border-radius: 50%;
      text-decoration: none;
      transition: all 0.3s ease;
    }
    
    .social-link:hover {
      background: var(--primary-dark);
      transform: translateY(-3px);
    }
    
    .footer-links {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    
    .footer-links li {
      margin-bottom: 0.75rem;
    }
    
    .footer-links a {
      color: var(--gray-300);
      text-decoration: none;
      transition: all 0.3s ease;
      display: inline-block;
    }
    
    .footer-links a:hover {
      color: var(--primary-color);
      transform: translateX(5px);
    }
    
    .contact-info {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    
    .contact-item {
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      color: var(--gray-300);
    }
    
    .contact-item i {
      color: var(--primary-color);
      margin-top: 0.25rem;
      flex-shrink: 0;
    }
    
    .contact-item span {
      line-height: 1.5;
    }
    
    .footer-bottom {
      border-top: 1px solid var(--gray-700);
      padding-top: 2rem;
    }
    
    .footer-bottom-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }
    
    .copyright {
      color: var(--gray-400);
      margin: 0;
    }
    
    .developed-by {
      color: var(--gray-400);
      margin: 0;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    
    .developed-by i {
      color: var(--danger-color);
      animation: heartbeat 1.5s ease-in-out infinite;
    }
    
    @keyframes heartbeat {
      0%, 50%, 100% { transform: scale(1); }
      25%, 75% { transform: scale(1.1); }
    }
    
    @media (max-width: 992px) {
      .footer-content {
        grid-template-columns: 1fr 1fr;
        gap: 2rem;
      }
    }
    
    @media (max-width: 768px) {
      .footer {
        padding: 2rem 0 1rem;
      }
      
      .footer-content {
        grid-template-columns: 1fr;
        gap: 2rem;
      }
      
      .footer-bottom-content {
        flex-direction: column;
        text-align: center;
      }
      
      .social-links {
        justify-content: center;
      }
    }
  `]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
