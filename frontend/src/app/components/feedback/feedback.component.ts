import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

/**
 * Customer Feedback Component
 * 
 * Allows customers to submit feedback and ratings about their experience
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="feedback-page">
      <!-- Header Section -->
      <div class="feedback-header">
        <div class="container">
          <button class="back-btn" (click)="goBack()">
            <i class="fas fa-arrow-left"></i>
            Back to Home
          </button>
          <h1 class="page-title">
            <i class="fas fa-star"></i>
            Share Your Experience
          </h1>
          <p class="page-subtitle">
            We value your feedback! Tell us about your dining experience.
          </p>
        </div>
      </div>

      <!-- Feedback Form -->
      <div class="feedback-container">
        <div class="container">
          <div class="feedback-card">
            
            <!-- Success Message -->
            <div class="success-message" *ngIf="submitSuccess">
              <div class="success-icon">
                <i class="fas fa-check-circle"></i>
              </div>
              <h3>Thank You!</h3>
              <p>Your feedback has been submitted successfully.</p>
              <p class="feedback-id">Feedback ID: <strong>{{ feedbackId }}</strong></p>
              <button class="btn btn-primary" (click)="resetForm()">
                Submit Another Feedback
              </button>
              <button class="btn btn-outline" (click)="goBack()">
                Go to Home
              </button>
            </div>

            <!-- Error Message -->
            <div class="error-message" *ngIf="submitError">
              <div class="error-icon">
                <i class="fas fa-exclamation-circle"></i>
              </div>
              <h3>Oops!</h3>
              <p>{{ errorMessage }}</p>
              <button class="btn btn-primary" (click)="clearError()">
                Try Again
              </button>
            </div>

            <!-- Feedback Form -->
            <form *ngIf="!submitSuccess && !submitError" (ngSubmit)="submitFeedback()" #feedbackForm="ngForm">
              
              <!-- Rating Section -->
              <div class="form-section">
                <label class="form-label">
                  <i class="fas fa-star"></i>
                  How would you rate your experience?
                  <span class="required">*</span>
                </label>
                <div class="rating-container">
                  <div class="stars">
                    <span 
                      *ngFor="let star of [1,2,3,4,5]"
                      class="star"
                      [class.active]="star <= selectedRating"
                      [class.hover]="star <= hoverRating"
                      (click)="setRating(star)"
                      (mouseenter)="hoverRating = star"
                      (mouseleave)="hoverRating = 0">
                      ★
                    </span>
                  </div>
                  <div class="rating-text" *ngIf="selectedRating > 0">
                    {{ getRatingText() }}
                  </div>
                </div>
              </div>

              <!-- Subject -->
              <div class="form-section">
                <label for="subject" class="form-label">
                  <i class="fas fa-heading"></i>
                  Subject
                  <span class="required">*</span>
                </label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject"
                  [(ngModel)]="feedback.subject"
                  class="form-input"
                  placeholder="e.g., Excellent Food & Service"
                  required
                  maxlength="100">
                <small class="form-help">Brief title for your feedback</small>
              </div>

              <!-- Comment -->
              <div class="form-section">
                <label for="comment" class="form-label">
                  <i class="fas fa-comment"></i>
                  Your Feedback
                  <span class="required">*</span>
                </label>
                <textarea 
                  id="comment" 
                  name="comment"
                  [(ngModel)]="feedback.comment"
                  class="form-textarea"
                  placeholder="Tell us about your experience... What did you like? What could be improved?"
                  required
                  maxlength="1000"
                  rows="6"></textarea>
                <small class="form-help">{{ feedback.comment.length }}/1000 characters</small>
              </div>

              <!-- Submit Button -->
              <div class="form-actions">
                <button 
                  type="submit" 
                  class="btn btn-primary btn-lg"
                  [disabled]="!feedbackForm.valid || selectedRating === 0 || isSubmitting">
                  <i class="fas fa-paper-plane" *ngIf="!isSubmitting"></i>
                  <i class="fas fa-spinner fa-spin" *ngIf="isSubmitting"></i>
                  {{ isSubmitting ? 'Submitting...' : 'Submit Feedback' }}
                </button>
                <button 
                  type="button" 
                  class="btn btn-outline"
                  (click)="resetForm()"
                  [disabled]="isSubmitting">
                  <i class="fas fa-redo"></i>
                  Reset
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .feedback-page {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding-bottom: 3rem;
    }

    .feedback-header {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      padding: 2rem 0;
      color: white;
      text-align: center;
    }

    .back-btn {
      background: rgba(255, 255, 255, 0.2);
      border: none;
      color: white;
      padding: 0.75rem 1.5rem;
      border-radius: 50px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 1.5rem;
      transition: all 0.3s ease;
    }

    .back-btn:hover {
      background: rgba(255, 255, 255, 0.3);
      transform: translateX(-5px);
    }

    .page-title {
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1rem;
    }

    .page-title i {
      color: #ffd700;
      animation: bounce 2s infinite;
    }

    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }

    .page-subtitle {
      font-size: 1.125rem;
      opacity: 0.9;
    }

    .feedback-container {
      padding: 3rem 0;
    }

    .container {
      max-width: 700px;
      margin: 0 auto;
      padding: 0 1rem;
    }

    .feedback-card {
      background: white;
      border-radius: 1.5rem;
      padding: 3rem;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    }

    .form-section {
      margin-bottom: 2rem;
    }

    .form-label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 1.125rem;
      font-weight: 600;
      color: #2d3748;
      margin-bottom: 0.75rem;
    }

    .form-label i {
      color: #667eea;
    }

    .required {
      color: #e53e3e;
      margin-left: 0.25rem;
    }

    .rating-container {
      text-align: center;
      padding: 1rem;
      background: #f7fafc;
      border-radius: 1rem;
    }

    .stars {
      display: flex;
      justify-content: center;
      gap: 0.5rem;
      font-size: 3rem;
      margin-bottom: 0.5rem;
    }

    .star {
      cursor: pointer;
      color: #cbd5e0;
      transition: all 0.2s ease;
      user-select: none;
    }

    .star:hover,
    .star.hover {
      color: #fbbf24;
      transform: scale(1.2);
    }

    .star.active {
      color: #fbbf24;
    }

    .rating-text {
      font-size: 1.125rem;
      font-weight: 600;
      color: #667eea;
    }

    .form-input,
    .form-textarea {
      width: 100%;
      padding: 1rem;
      border: 2px solid #e2e8f0;
      border-radius: 0.75rem;
      font-size: 1rem;
      transition: all 0.3s ease;
      font-family: inherit;
    }

    .form-input:focus,
    .form-textarea:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .form-textarea {
      resize: vertical;
      min-height: 150px;
    }

    .form-help {
      display: block;
      margin-top: 0.5rem;
      font-size: 0.875rem;
      color: #718096;
    }

    .form-actions {
      display: flex;
      gap: 1rem;
      margin-top: 2rem;
    }

    .btn {
      padding: 1rem 2rem;
      border: none;
      border-radius: 0.75rem;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      transition: all 0.3s ease;
      text-decoration: none;
    }

    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      flex: 1;
    }

    .btn-primary:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
    }

    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .btn-outline {
      background: white;
      color: #667eea;
      border: 2px solid #667eea;
    }

    .btn-outline:hover:not(:disabled) {
      background: #667eea;
      color: white;
    }

    .btn-lg {
      padding: 1.25rem 2.5rem;
      font-size: 1.125rem;
    }

    .success-message,
    .error-message {
      text-align: center;
      padding: 2rem;
    }

    .success-icon,
    .error-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
    }

    .success-icon {
      color: #48bb78;
    }

    .error-icon {
      color: #f56565;
    }

    .success-message h3,
    .error-message h3 {
      font-size: 2rem;
      margin-bottom: 1rem;
      color: #2d3748;
    }

    .success-message p,
    .error-message p {
      font-size: 1.125rem;
      color: #4a5568;
      margin-bottom: 1rem;
    }

    .feedback-id {
      background: #f7fafc;
      padding: 1rem;
      border-radius: 0.5rem;
      margin: 1rem 0;
    }

    .success-message .btn,
    .error-message .btn {
      margin: 0.5rem;
    }

    @media (max-width: 768px) {
      .feedback-card {
        padding: 2rem 1.5rem;
      }

      .page-title {
        font-size: 2rem;
      }

      .stars {
        font-size: 2.5rem;
      }

      .form-actions {
        flex-direction: column;
      }

      .btn {
        width: 100%;
      }
    }
  `]
})
export class FeedbackComponent {
  selectedRating = 0;
  hoverRating = 0;
  isSubmitting = false;
  submitSuccess = false;
  submitError = false;
  errorMessage = '';
  feedbackId: number | null = null;

  feedback = {
    subject: '',
    comment: '',
    rating: 0
  };

  constructor(
    private router: Router,
    private http: HttpClient
  ) {}

  setRating(rating: number): void {
    this.selectedRating = rating;
    this.feedback.rating = rating;
  }

  getRatingText(): string {
    const texts = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];
    return texts[this.selectedRating] || '';
  }

  submitFeedback(): void {
    if (this.selectedRating === 0) {
      alert('Please select a rating!');
      return;
    }

    this.isSubmitting = true;
    this.submitError = false;

    const feedbackData = {
      rating: this.selectedRating,
      subject: this.feedback.subject,
      comment: this.feedback.comment
    };

    this.http.post<any>('http://localhost:8080/api/feedback', feedbackData)
      .subscribe({
        next: (response) => {
          console.log('Feedback submitted successfully:', response);
          this.submitSuccess = true;
          this.feedbackId = response.id;
          this.isSubmitting = false;
        },
        error: (error) => {
          console.error('Error submitting feedback:', error);
          this.submitError = true;
          this.errorMessage = 'Failed to submit feedback. Please make sure the backend is running.';
          this.isSubmitting = false;
        }
      });
  }

  resetForm(): void {
    this.selectedRating = 0;
    this.hoverRating = 0;
    this.feedback = {
      subject: '',
      comment: '',
      rating: 0
    };
    this.submitSuccess = false;
    this.submitError = false;
    this.errorMessage = '';
    this.feedbackId = null;
  }

  clearError(): void {
    this.submitError = false;
    this.errorMessage = '';
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}

