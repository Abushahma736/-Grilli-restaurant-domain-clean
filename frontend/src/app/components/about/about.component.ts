import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * About Component for Grilli Restaurant Management System
 * 
 * Displays information about the restaurant and its story.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="about-page">
      <!-- Hero Section -->
      <section class="hero-section">
        <div class="container">
          <div class="hero-content">
            <h1 class="hero-title">About Grilli Restaurant</h1>
            <p class="hero-subtitle">
              Crafting exceptional dining experiences with passion, quality, and innovation since our founding.
            </p>
          </div>
        </div>
      </section>
      
      <!-- Story Section -->
      <section class="story-section">
        <div class="container">
          <div class="story-content">
            <div class="story-text">
              <h2>Our Story</h2>
              <p>
                Founded with a vision to create memorable dining experiences, Grilli Restaurant has been serving 
                exceptional cuisine in a warm, welcoming atmosphere. Our journey began with a simple belief: 
                great food brings people together.
              </p>
              <p>
                Today, we continue to honor that tradition while embracing innovation in our kitchen and service. 
                Every dish tells a story, every meal creates a memory, and every visit feels like coming home.
              </p>
            </div>
            <div class="story-image">
              <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop" alt="Restaurant Interior">
            </div>
          </div>
        </div>
      </section>
      
      <!-- Values Section -->
      <section class="values-section">
        <div class="container">
          <h2 class="section-title">Our Values</h2>
          <div class="values-grid">
            <div class="value-card">
              <div class="value-icon">
                <i class="fas fa-leaf"></i>
              </div>
              <h3>Fresh Ingredients</h3>
              <p>We source the finest, freshest ingredients from local suppliers to ensure the highest quality in every dish.</p>
            </div>
            
            <div class="value-card">
              <div class="value-icon">
                <i class="fas fa-users"></i>
              </div>
              <h3>Community Focus</h3>
              <p>We're proud to be part of our local community, supporting local farmers and creating lasting relationships.</p>
            </div>
            
            <div class="value-card">
              <div class="value-icon">
                <i class="fas fa-heart"></i>
              </div>
              <h3>Passion for Service</h3>
              <p>Our team is dedicated to providing exceptional service that makes every guest feel special and valued.</p>
            </div>
            
            <div class="value-card">
              <div class="value-icon">
                <i class="fas fa-star"></i>
              </div>
              <h3>Excellence</h3>
              <p>We strive for excellence in everything we do, from food preparation to customer experience.</p>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Team Section -->
      <section class="team-section">
        <div class="container">
          <h2 class="section-title">Meet Our Team</h2>
          <div class="team-grid">
            <div class="team-member">
              <div class="member-photo">
                <img src="https://images.unsplash.com/photo-1556909114-3c7a3c64da78?w=300&h=300&fit=crop" alt="Head Chef">
              </div>
              <h3>Chef Maria Rodriguez</h3>
              <p class="member-role">Head Chef</p>
              <p class="member-bio">With over 15 years of culinary experience, Chef Maria brings creativity and passion to every dish.</p>
            </div>
            
            <div class="team-member">
              <div class="member-photo">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop" alt="Restaurant Manager">
              </div>
              <h3>John Smith</h3>
              <p class="member-role">Restaurant Manager</p>
              <p class="member-bio">John ensures every guest has an exceptional dining experience with his attention to detail and hospitality.</p>
            </div>
            
            <div class="team-member">
              <div class="member-photo">
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop" alt="Sommelier">
              </div>
              <h3>Sarah Johnson</h3>
              <p class="member-role">Sommelier</p>
              <p class="member-bio">Sarah curates our wine selection and helps guests find the perfect pairing for their meal.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .about-page {
      min-height: 100vh;
    }
    
    /* Hero Section */
    .hero-section {
      background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
      color: var(--white);
      padding: 6rem 0;
      text-align: center;
    }
    
    .hero-title {
      font-size: 3.5rem;
      font-weight: 700;
      margin-bottom: 1.5rem;
    }
    
    .hero-subtitle {
      font-size: 1.25rem;
      opacity: 0.9;
      max-width: 600px;
      margin: 0 auto;
      line-height: 1.6;
    }
    
    /* Story Section */
    .story-section {
      padding: 6rem 0;
      background: var(--white);
    }
    
    .story-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
    }
    
    .story-text h2 {
      font-size: 2.5rem;
      font-weight: 600;
      margin-bottom: 2rem;
      color: var(--dark-color);
    }
    
    .story-text p {
      font-size: 1.125rem;
      line-height: 1.8;
      color: var(--gray-600);
      margin-bottom: 1.5rem;
    }
    
    .story-image img {
      width: 100%;
      height: 400px;
      object-fit: cover;
      border-radius: 1rem;
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
    }
    
    /* Values Section */
    .values-section {
      padding: 6rem 0;
      background: var(--gray-100);
    }
    
    .section-title {
      text-align: center;
      font-size: 2.5rem;
      font-weight: 600;
      margin-bottom: 4rem;
      color: var(--dark-color);
    }
    
    .values-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
    }
    
    .value-card {
      background: var(--white);
      padding: 2rem;
      border-radius: 1rem;
      text-align: center;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
    }
    
    .value-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
    }
    
    .value-icon {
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
    
    .value-card h3 {
      font-size: 1.5rem;
      font-weight: 600;
      margin-bottom: 1rem;
      color: var(--dark-color);
    }
    
    .value-card p {
      color: var(--gray-600);
      line-height: 1.6;
    }
    
    /* Team Section */
    .team-section {
      padding: 6rem 0;
      background: var(--white);
    }
    
    .team-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 3rem;
    }
    
    .team-member {
      text-align: center;
    }
    
    .member-photo {
      width: 200px;
      height: 200px;
      margin: 0 auto 2rem;
      border-radius: 50%;
      overflow: hidden;
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
    }
    
    .member-photo img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    
    .team-member h3 {
      font-size: 1.5rem;
      font-weight: 600;
      margin-bottom: 0.5rem;
      color: var(--dark-color);
    }
    
    .member-role {
      font-size: 1rem;
      color: var(--primary-color);
      font-weight: 500;
      margin-bottom: 1rem;
    }
    
    .member-bio {
      color: var(--gray-600);
      line-height: 1.6;
    }
    
    /* Responsive Design */
    @media (max-width: 768px) {
      .hero-title {
        font-size: 2.5rem;
      }
      
      .hero-subtitle {
        font-size: 1rem;
      }
      
      .story-content {
        grid-template-columns: 1fr;
        gap: 2rem;
      }
      
      .story-text h2 {
        font-size: 2rem;
      }
      
      .story-text p {
        font-size: 1rem;
      }
      
      .section-title {
        font-size: 2rem;
      }
      
      .values-grid {
        grid-template-columns: 1fr;
      }
      
      .team-grid {
        grid-template-columns: 1fr;
      }
      
      .member-photo {
        width: 150px;
        height: 150px;
      }
    }
  `]
})
export class AboutComponent {}
