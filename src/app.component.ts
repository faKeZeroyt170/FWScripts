
import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { CartService } from './services/cart.service';
import { AuthService } from './services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule, FormsModule],
  templateUrl: './app.component.html'
})
export class AppComponent {
  cartService = inject(CartService);
  authService = inject(AuthService);
  router = inject(Router);

  showAdminModal = signal(false);
  adminPassword = signal('');
  adminError = signal('');
  mobileMenuOpen = signal(false);

  toggleMobileMenu() {
    this.mobileMenuOpen.update(v => !v);
  }

  openAdminModal() {
    // If already admin, go to dashboard
    if (this.authService.isAdmin()) {
      this.router.navigate(['/admin-dashboard']);
    } else {
      this.adminPassword.set('');
      this.adminError.set('');
      this.showAdminModal.set(true);
    }
  }

  closeAdminModal() {
    this.showAdminModal.set(false);
  }

  submitAdminPassword() {
    if (this.adminPassword() === 'FWScripts') {
      this.authService.setAdminSession();
      this.showAdminModal.set(false);
      this.router.navigate(['/admin-dashboard']);
    } else {
      this.adminError.set('Falsches Passwort!');
    }
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
