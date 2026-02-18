
import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div class="max-w-md w-full bg-gray-800 p-8 rounded-lg border border-gray-700 shadow-xl">
        <h2 class="text-3xl font-bold text-center mb-6 text-cyan-400">Registrieren</h2>
        
        <form (ngSubmit)="onSubmit()" #regForm="ngForm" class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm text-gray-400 mb-1">Vorname</label>
              <input type="text" [(ngModel)]="firstName" name="firstName" required class="w-full bg-gray-900 border border-gray-600 rounded p-2 focus:border-cyan-500 outline-none">
            </div>
            <div>
              <label class="block text-sm text-gray-400 mb-1">Nachname</label>
              <input type="text" [(ngModel)]="lastName" name="lastName" required class="w-full bg-gray-900 border border-gray-600 rounded p-2 focus:border-cyan-500 outline-none">
            </div>
          </div>

          <div>
            <label class="block text-sm text-gray-400 mb-1">E-Mail</label>
            <input type="email" [(ngModel)]="email" name="email" required class="w-full bg-gray-900 border border-gray-600 rounded p-2 focus:border-cyan-500 outline-none">
          </div>
          
          <div>
            <label class="block text-sm text-gray-400 mb-1">Passwort</label>
            <input type="password" [(ngModel)]="password" name="password" required minlength="6" class="w-full bg-gray-900 border border-gray-600 rounded p-2 focus:border-cyan-500 outline-none">
          </div>

          @if (errorMessage()) {
             <div class="text-red-400 text-sm text-center">{{ errorMessage() }}</div>
          }

          <button type="submit" [disabled]="!regForm.form.valid" class="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 rounded transition shadow-lg shadow-cyan-900/50 mt-4 disabled:opacity-50">
            Konto erstellen
          </button>
        </form>

        <div class="mt-6 text-center text-sm text-gray-400">
          Bereits ein Konto? <a routerLink="/login" class="text-cyan-400 hover:underline">Anmelden</a>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  authService = inject(AuthService);
  router = inject(Router);

  firstName = '';
  lastName = '';
  email = '';
  password = '';
  errorMessage = signal('');

  onSubmit() {
    if (this.authService.register(this.email, this.password, this.firstName, this.lastName)) {
      this.router.navigate(['/profile']);
    } else {
      this.errorMessage.set('E-Mail wird bereits verwendet.');
    }
  }
}
