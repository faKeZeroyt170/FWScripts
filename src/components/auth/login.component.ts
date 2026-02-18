
import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="min-h-[80vh] flex items-center justify-center px-4">
      <div class="max-w-md w-full bg-gray-800 p-8 rounded-lg border border-gray-700 shadow-xl">
        <h2 class="text-3xl font-bold text-center mb-6 text-cyan-400">Login</h2>
        
        <form (ngSubmit)="onSubmit()" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-gray-400 mb-1">E-Mail</label>
            <input type="email" [(ngModel)]="email" name="email" required class="w-full bg-gray-900 border border-gray-600 rounded p-3 focus:border-cyan-500 focus:outline-none text-white">
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-400 mb-1">Passwort</label>
            <input type="password" [(ngModel)]="password" name="password" required class="w-full bg-gray-900 border border-gray-600 rounded p-3 focus:border-cyan-500 focus:outline-none text-white">
            <div class="text-right mt-1">
              <a href="#" class="text-xs text-gray-500 hover:text-cyan-400">Passwort vergessen?</a>
            </div>
          </div>

          @if (errorMessage()) {
            <div class="bg-red-900/50 border border-red-500 text-red-200 text-sm p-3 rounded">
              {{ errorMessage() }}
            </div>
          }

          <button type="submit" class="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 rounded transition shadow-lg shadow-cyan-900/50">
            Anmelden
          </button>
        </form>

        <div class="mt-6 text-center text-sm text-gray-400">
          Noch kein Konto? <a routerLink="/register" class="text-cyan-400 hover:underline">Jetzt registrieren</a>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  authService = inject(AuthService);
  router = inject(Router);

  email = '';
  password = '';
  errorMessage = signal('');

  onSubmit() {
    if (this.authService.login(this.email, this.password)) {
      this.router.navigate(['/profile']);
    } else {
      this.errorMessage.set('Ungültige E-Mail oder Passwort');
    }
  }
}
