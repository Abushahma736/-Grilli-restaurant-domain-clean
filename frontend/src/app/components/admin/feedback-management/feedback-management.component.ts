import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

/**
 * Feedback Management Component for Admin Panel
 * 
 * Provides comprehensive feedback management functionality:
 * - View all customer feedback
 * - Filter by rating and status
 * - Approve/reject feedback
 * - Delete feedback
 * - View statistics
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Component({
  selector: 'app-feedback-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="feedback-management">
      <div class="container">
        <!-- Page Header -->
        <div class="page-header">
          <h1><i class="fas fa-star"></i> Feedback Management</h1>
          <p>Manage customer reviews and ratings</p>
        </div>

        <!-- Statistics Cards -->
        <div class="stats-grid" *ngIf="!isLoading">
          <div class="stat-card">
            <div class="stat-value">{{feedbacks.length}}</div>
            <div class="stat-label">Total Feedback</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">{{getPendingCount()}}</div>
            <div class="stat-label">Pending Review</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">{{getApprovedCount()}}</div>
            <div class="stat-label">Approved</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">{{getAverageRating()}}</div>
            <div class="stat-label">Average Rating</div>
          </div>
        </div>

        <!-- Filters -->
        <div class="filters-section">
          <div class="filter-buttons">
            <button class="filter-btn" [class.active]="selectedStatus === 'ALL'" 
                    (click)="filterByStatus('ALL')">
              All ({{feedbacks.length}})
            </button>
            <button class="filter-btn" [class.active]="selectedStatus === 'PENDING'" 
                    (click)="filterByStatus('PENDING')">
              Pending ({{getStatusCount('PENDING')}})
            </button>
            <button class="filter-btn" [class.active]="selectedStatus === 'APPROVED'" 
                    (click)="filterByStatus('APPROVED')">
              Approved ({{getStatusCount('APPROVED')}})
            </button>
            <button class="filter-btn" [class.active]="selectedStatus === 'REJECTED'" 
                    (click)="filterByStatus('REJECTED')">
              Rejected ({{getStatusCount('REJECTED')}})
            </button>
          </div>
        </div>

        <!-- Feedback List -->
        <div class="feedback-section">
          <div class="loading" *ngIf="isLoading">
            <div class="spinner"></div>
            <p>Loading feedback...</p>
          </div>

          <div class="feedback-grid" *ngIf="!isLoading && filteredFeedbacks.length > 0">
            <div class="feedback-card" *ngFor="let feedback of filteredFeedbacks">
              <div class="feedback-header">
                <div class="feedback-id">Feedback #{{feedback.id}}</div>
                <div class="rating-stars">
                  <span *ngFor="let star of [1,2,3,4,5]">
                    {{star <= feedback.rating ? '★' : '☆'}}
                  </span>
                  <span class="rating-number">({{feedback.rating}}/5)</span>
                </div>
              </div>

              <div class="feedback-subject">
                <strong>{{feedback.subject}}</strong>
              </div>

              <div class="feedback-comment">
                {{feedback.comment}}
              </div>

              <div class="feedback-meta">
                <div class="meta-item">
                  <i class="fas fa-user"></i>
                  {{feedback.userName || 'Anonymous'}}
                </div>
                <div class="meta-item">
                  <i class="fas fa-envelope"></i>
                  {{feedback.userEmail || 'N/A'}}
                </div>
                <div class="meta-item">
                  <i class="fas fa-clock"></i>
                  {{formatDate(feedback.createdAt)}}
                </div>
              </div>

              <div class="feedback-footer">
                <span class="status-badge" [ngClass]="getStatusClass(feedback.status)">
                  {{feedback.status}}
                </span>
                
                <div class="action-buttons">
                  <button class="btn-sm btn-success" 
                          (click)="updateStatus(feedback.id, 'APPROVED')"
                          *ngIf="feedback.status === 'PENDING'">
                    ✓ Approve
                  </button>
                  <button class="btn-sm btn-warning" 
                          (click)="updateStatus(feedback.id, 'REJECTED')"
                          *ngIf="feedback.status === 'PENDING'">
                    ✗ Reject
                  </button>
                  <button class="btn-sm btn-danger" 
                          (click)="deleteFeedback(feedback.id)">
                    🗑️ Delete
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div class="no-data" *ngIf="!isLoading && filteredFeedbacks.length === 0">
            <i class="fas fa-star"></i>
            <p>No feedback found</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .feedback-management {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 2rem 0;
    }

    .container {
      max-width: 1400px;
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

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .stat-card {
      background: white;
      border-radius: 15px;
      padding: 2rem;
      text-align: center;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }

    .stat-value {
      font-size: 2.5rem;
      font-weight: 700;
      color: #667eea;
      margin-bottom: 0.5rem;
    }

    .stat-label {
      font-size: 0.9rem;
      color: #666;
      font-weight: 600;
    }

    .filters-section {
      background: white;
      border-radius: 15px;
      padding: 1.5rem;
      margin-bottom: 2rem;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }

    .filter-buttons {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    .filter-btn {
      padding: 0.5rem 1rem;
      border: 2px solid #e9ecef;
      background: white;
      border-radius: 25px;
      cursor: pointer;
      transition: all 0.3s ease;
      font-size: 0.9rem;
      font-weight: 500;
    }

    .filter-btn:hover {
      border-color: #667eea;
      color: #667eea;
    }

    .filter-btn.active {
      background: #667eea;
      border-color: #667eea;
      color: white;
    }

    .feedback-section {
      background: white;
      border-radius: 15px;
      padding: 1.5rem;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }

    .feedback-grid {
      display: grid;
      gap: 1.5rem;
    }

    .feedback-card {
      background: #f8f9fa;
      border-left: 4px solid #667eea;
      padding: 1.5rem;
      border-radius: 10px;
      transition: all 0.3s ease;
    }

    .feedback-card:hover {
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
      transform: translateY(-2px);
    }

    .feedback-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
    }

    .feedback-id {
      font-weight: 700;
      color: #667eea;
      font-size: 1.1rem;
    }

    .rating-stars {
      font-size: 1.5rem;
      color: #ffc107;
    }

    .rating-number {
      font-size: 0.9rem;
      color: #666;
      margin-left: 0.5rem;
    }

    .feedback-subject {
      font-size: 1.1rem;
      color: #333;
      margin-bottom: 0.75rem;
    }

    .feedback-comment {
      color: #666;
      line-height: 1.6;
      margin-bottom: 1rem;
    }

    .feedback-meta {
      display: flex;
      gap: 1.5rem;
      flex-wrap: wrap;
      margin-bottom: 1rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid #dee2e6;
    }

    .meta-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: #666;
      font-size: 0.9rem;
    }

    .meta-item i {
      color: #667eea;
    }

    .feedback-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .status-badge {
      padding: 0.4rem 1rem;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 600;
      text-transform: uppercase;
    }

    .status-badge.pending {
      background: #fff3cd;
      color: #856404;
    }

    .status-badge.approved {
      background: #d4edda;
      color: #155724;
    }

    .status-badge.rejected {
      background: #f8d7da;
      color: #721c24;
    }

    .action-buttons {
      display: flex;
      gap: 0.5rem;
    }

    .btn-sm {
      padding: 0.4rem 0.8rem;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 0.85rem;
      font-weight: 500;
      transition: all 0.3s ease;
    }

    .btn-success {
      background: #28a745;
      color: white;
    }

    .btn-success:hover {
      background: #218838;
    }

    .btn-warning {
      background: #ffc107;
      color: #212529;
    }

    .btn-warning:hover {
      background: #e0a800;
    }

    .btn-danger {
      background: #dc3545;
      color: white;
    }

    .btn-danger:hover {
      background: #c82333;
    }

    .loading {
      text-align: center;
      padding: 3rem;
      color: #666;
    }

    .spinner {
      width: 40px;
      height: 40px;
      border: 4px solid #f3f3f3;
      border-top: 4px solid #667eea;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 1rem;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .no-data {
      text-align: center;
      padding: 3rem;
      color: #666;
    }

    .no-data i {
      font-size: 3rem;
      margin-bottom: 1rem;
      opacity: 0.5;
    }

    @media (max-width: 768px) {
      .stats-grid {
        grid-template-columns: 1fr 1fr;
      }

      .filter-buttons {
        flex-direction: column;
      }

      .feedback-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
      }

      .feedback-meta {
        flex-direction: column;
        gap: 0.5rem;
      }

      .feedback-footer {
        flex-direction: column;
        align-items: flex-start;
      }
    }
  `]
})
export class FeedbackManagementComponent implements OnInit {
  feedbacks: any[] = [];
  filteredFeedbacks: any[] = [];
  selectedStatus: string = 'ALL';
  isLoading = false;
  private apiUrl = 'http://localhost:8080/api/admin/feedback';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadFeedback();
  }

  loadFeedback(): void {
    this.isLoading = true;
    console.log('Loading feedback from admin endpoint...');
    
    this.http.get<any[]>(this.apiUrl).subscribe({
      next: (feedbacks) => {
        console.log('Feedback loaded:', feedbacks.length, 'items');
        console.log('Data:', feedbacks);
        this.feedbacks = feedbacks;
        this.filteredFeedbacks = feedbacks;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading feedback:', error);
        alert('Error loading feedback');
        this.isLoading = false;
      }
    });
  }

  filterByStatus(status: string): void {
    this.selectedStatus = status;
    if (status === 'ALL') {
      this.filteredFeedbacks = this.feedbacks;
    } else {
      this.filteredFeedbacks = this.feedbacks.filter(f => f.status === status);
    }
  }

  getStatusCount(status: string): number {
    return this.feedbacks.filter(f => f.status === status).length;
  }

  getPendingCount(): number {
    return this.getStatusCount('PENDING');
  }

  getApprovedCount(): number {
    return this.getStatusCount('APPROVED');
  }

  getAverageRating(): string {
    if (this.feedbacks.length === 0) return '0.0';
    const sum = this.feedbacks.reduce((acc, f) => acc + (f.rating || 0), 0);
    return (sum / this.feedbacks.length).toFixed(1);
  }

  getStatusClass(status: string): string {
    return status.toLowerCase();
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleString();
  }

  updateStatus(feedbackId: number, newStatus: string): void {
    const messages = {
      'APPROVED': 'Approve this feedback?',
      'REJECTED': 'Reject this feedback?'
    };

    if (confirm(messages[newStatus as keyof typeof messages])) {
      this.http.put(`http://localhost:8080/api/admin/feedback/${feedbackId}/status`, { status: newStatus })
        .subscribe({
          next: () => {
            this.loadFeedback();
            alert(`Feedback ${newStatus.toLowerCase()} successfully!`);
          },
          error: (error) => {
            console.error('Error updating feedback:', error);
            alert('Error updating feedback status');
          }
        });
    }
  }

  deleteFeedback(feedbackId: number): void {
    if (confirm('Are you sure you want to delete this feedback? This cannot be undone.')) {
      this.http.delete(`http://localhost:8080/api/admin/feedback/${feedbackId}`)
        .subscribe({
          next: () => {
            this.loadFeedback();
            alert('Feedback deleted successfully!');
          },
          error: (error) => {
            console.error('Error deleting feedback:', error);
            alert('Error deleting feedback');
          }
        });
    }
  }
}

