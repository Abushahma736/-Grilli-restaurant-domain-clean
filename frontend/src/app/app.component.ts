import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';

/**
 * Main App Component for Grilli Restaurant Management System
 * 
 * This is the root component of the Angular application.
 * It provides the main layout structure with header, router outlet, and footer.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, FooterComponent],
  template: `
    <div class="app-container">
      <app-header></app-header>
      
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
      
      <app-footer></app-footer>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }
    
    .main-content {
      flex: 1;
      padding-top: 80px; /* Account for fixed header */
    }
    
    @media (max-width: 768px) {
      .main-content {
        padding-top: 70px;
      }
    }
  `]
})
export class AppComponent {
  title = 'Grilli Restaurant Management System';
}
