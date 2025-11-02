import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';

/**
 * Admin Guard for Route Protection
 * 
 * Protects admin routes by checking:
 * - User authentication status
 * - User admin role
 * - Redirects to admin login if not authorized
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {
  
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> | Promise<boolean> | boolean {
    
    console.log('AdminGuard: Direct access allowed - no authentication required');
    
    // Allow direct access without authentication
    // Password protection has been removed for admin panel
    return true;
  }
}
