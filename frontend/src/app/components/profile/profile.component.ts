import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="profile-page">
      <div class="container">
        <h1>User Profile</h1>
        <p>Profile management functionality will be implemented here.</p>
      </div>
    </div>
  `,
  styles: [`
    .profile-page {
      min-height: 100vh;
      padding: 2rem 0;
      background: var(--gray-100);
    }
    
    .profile-page h1 {
      text-align: center;
      margin-bottom: 2rem;
      color: var(--dark-color);
    }
    
    .profile-page p {
      text-align: center;
      color: var(--gray-600);
    }
  `]
})
export class ProfileComponent {
}
