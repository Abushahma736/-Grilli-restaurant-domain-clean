import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

/**
 * Contact Component for Grilli Restaurant Management System
 * 
 * Displays contact information and provides a contact form.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="contact-page">
      <!-- Page Header -->
      <section class="page-header">
        <div class="container">
          <div class="header-content">
            <h1 class="page-title">Contact Us</h1>
            <p class="page-subtitle">
              We'd love to hear from you. Get in touch with us for reservations, questions, or feedback.
            </p>
          </div>
        </div>
      </section>
      
      <!-- Contact Information -->
      <section class="contact-info-section">
        <div class="container">
          <div class="contact-grid">
            <div class="contact-card">
              <div class="contact-icon">
                <i class="fas fa-map-marker-alt"></i>
              </div>
              <h3>Visit Us</h3>
              <p>123 Restaurant Street<br>Food City, FC 12345<br>United States</p>
            </div>
            
            <div class="contact-card">
              <div class="contact-icon">
                <i class="fas fa-phone"></i>
              </div>
              <h3>Call Us</h3>
              <p>+1 (555) 123-4567<br>Mon-Sun: 11:00 AM - 10:00 PM</p>
            </div>
            
            <div class="contact-card">
              <div class="contact-icon">
                <i class="fas fa-envelope"></i>
              </div>
              <h3>Email Us</h3>
              <p>info&#64;grilli-restaurant.com<br>reservations&#64;grilli-restaurant.com</p>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Contact Form -->
      <section class="contact-form-section">
        <div class="container">
          <div class="form-container">
            <div class="form-header">
              <h2>Send us a Message</h2>
              <p>Fill out the form below and we'll get back to you as soon as possible.</p>
            </div>
            
            <form class="contact-form" (ngSubmit)="onSubmit()" #contactForm="ngForm">
              <div class="form-row">
                <div class="form-group">
                  <label for="firstName" class="form-label">First Name *</label>
                  <input 
                    type="text" 
                    id="firstName" 
                    name="firstName"
                    class="form-control"
                    [(ngModel)]="formData.firstName"
                    required>
                </div>
                
                <div class="form-group">
                  <label for="lastName" class="form-label">Last Name *</label>
                  <input 
                    type="text" 
                    id="lastName" 
                    name="lastName"
                    class="form-control"
                    [(ngModel)]="formData.lastName"
                    required>
                </div>
              </div>
              
              <div class="form-row">
                <div class="form-group">
                  <label for="email" class="form-label">Email *</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email"
                    class="form-control"
                    [(ngModel)]="formData.email"
                    required
                    email>
                </div>
                
                <div class="form-group">
                  <label for="phone" class="form-label">Phone</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone"
                    class="form-control"
                    [(ngModel)]="formData.phone">
                </div>
              </div>
              
              <div class="form-group">
                <label for="subject" class="form-label">Subject *</label>
                <select 
                  id="subject" 
                  name="subject"
                  class="form-control"
                  [(ngModel)]="formData.subject"
                  required>
                  <option value="">Select a subject</option>
                  <option value="reservation">Reservation</option>
                  <option value="general">General Inquiry</option>
                  <option value="feedback">Feedback</option>
                  <option value="complaint">Complaint</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div class="form-group">
                <label for="message" class="form-label">Message *</label>
                <textarea 
                  id="message" 
                  name="message"
                  class="form-control"
                  rows="5"
                  [(ngModel)]="formData.message"
                  required
                  placeholder="Please provide details about your inquiry..."></textarea>
              </div>
              
              <div class="form-actions">
                <button 
                  type="submit" 
                  class="btn btn-primary btn-lg"
                  [disabled]="!contactForm.valid || submitting">
                  <span *ngIf="submitting" class="spinner"></span>
                  <i *ngIf="!submitting" class="fas fa-paper-plane"></i>
                  {{submitting ? 'Sending...' : 'Send Message'}}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
      
      <!-- Map Section -->
      <section class="map-section">
        <div class="container">
          <h2 class="section-title">Find Us</h2>
          <div class="map-container">
            <div class="map-placeholder">
              <i class="fas fa-map-marked-alt"></i>
              <p>Interactive Map</p>
              <small>123 Restaurant Street, Food City, FC 12345</small>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .contact-page {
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
    
    /* Contact Information */
    .contact-info-section {
      padding: 4rem 0;
      background: var(--white);
    }
    
    .contact-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }
    
    .contact-card {
      text-align: center;
      padding: 2rem;
      border-radius: 1rem;
      background: var(--gray-100);
      transition: all 0.3s ease;
    }
    
    .contact-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
    }
    
    .contact-icon {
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
    
    .contact-card h3 {
      font-size: 1.5rem;
      font-weight: 600;
      margin-bottom: 1rem;
      color: var(--dark-color);
    }
    
    .contact-card p {
      color: var(--gray-600);
      line-height: 1.6;
    }
    
    /* Contact Form */
    .contact-form-section {
      padding: 4rem 0;
      background: var(--gray-100);
    }
    
    .form-container {
      max-width: 800px;
      margin: 0 auto;
      background: var(--white);
      padding: 3rem;
      border-radius: 1rem;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    }
    
    .form-header {
      text-align: center;
      margin-bottom: 2rem;
    }
    
    .form-header h2 {
      font-size: 2rem;
      font-weight: 600;
      margin-bottom: 1rem;
      color: var(--dark-color);
    }
    
    .form-header p {
      color: var(--gray-600);
    }
    
    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }
    
    .form-group {
      display: flex;
      flex-direction: column;
    }
    
    .form-label {
      font-weight: 500;
      margin-bottom: 0.5rem;
      color: var(--dark-color);
    }
    
    .form-control {
      padding: 0.75rem;
      border: 2px solid var(--gray-300);
      border-radius: 0.5rem;
      font-size: 1rem;
      transition: border-color 0.3s ease;
    }
    
    .form-control:focus {
      outline: none;
      border-color: var(--primary-color);
      box-shadow: 0 0 0 0.2rem rgba(255, 107, 53, 0.25);
    }
    
    .form-control.is-invalid {
      border-color: var(--danger-color);
    }
    
    .form-control:invalid {
      border-color: var(--danger-color);
    }
    
    .form-actions {
      text-align: center;
      margin-top: 1rem;
    }
    
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 1rem 2rem;
      font-size: 1.125rem;
      font-weight: 500;
      border: none;
      border-radius: 0.75rem;
      cursor: pointer;
      transition: all 0.3s ease;
      text-decoration: none;
    }
    
    .btn-primary {
      background: var(--primary-color);
      color: var(--white);
    }
    
    .btn-primary:hover:not(:disabled) {
      background: var(--primary-dark);
      transform: translateY(-2px);
    }
    
    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
    }
    
    .btn-lg {
      padding: 1rem 2rem;
      font-size: 1.125rem;
    }
    
    /* Map Section */
    .map-section {
      padding: 4rem 0;
      background: var(--white);
    }
    
    .section-title {
      text-align: center;
      font-size: 2.5rem;
      font-weight: 600;
      margin-bottom: 3rem;
      color: var(--dark-color);
    }
    
    .map-container {
      max-width: 800px;
      margin: 0 auto;
    }
    
    .map-placeholder {
      height: 400px;
      background: var(--gray-200);
      border-radius: 1rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: var(--gray-500);
      border: 2px dashed var(--gray-400);
    }
    
    .map-placeholder i {
      font-size: 4rem;
      margin-bottom: 1rem;
    }
    
    .map-placeholder p {
      font-size: 1.5rem;
      font-weight: 500;
      margin-bottom: 0.5rem;
    }
    
    .map-placeholder small {
      font-size: 1rem;
    }
    
    /* Responsive Design */
    @media (max-width: 768px) {
      .page-title {
        font-size: 2rem;
      }
      
      .page-subtitle {
        font-size: 1rem;
      }
      
      .contact-grid {
        grid-template-columns: 1fr;
      }
      
      .form-container {
        padding: 2rem 1rem;
      }
      
      .form-row {
        grid-template-columns: 1fr;
      }
      
      .section-title {
        font-size: 2rem;
      }
      
      .map-placeholder {
        height: 300px;
      }
    }
  `]
})
export class ContactComponent {
  formData = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };
  
  submitting = false;
  
  onSubmit(): void {
    if (this.submitting) return;
    
    this.submitting = true;
    
    // TODO: Implement form submission to backend
    console.log('Form submitted:', this.formData);
    
    // Simulate API call
    setTimeout(() => {
      this.submitting = false;
      alert('Thank you for your message! We will get back to you soon.');
      this.resetForm();
    }, 2000);
  }
  
  private resetForm(): void {
    this.formData = {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    };
  }
}
