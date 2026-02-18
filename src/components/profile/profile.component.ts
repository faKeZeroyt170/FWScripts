
import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="max-w-4xl mx-auto px-4 py-12">
      <div class="flex items-center justify-between mb-8">
        <h1 class="text-3xl font-bold">My Account</h1>
        <button (click)="logout()" class="text-red-400 hover:text-red-300">Sign Out</button>
      </div>

      @if (authService.currentUser(); as user) {
        <div class="bg-gray-800 rounded-lg border border-gray-700 p-6 mb-8">
          <h2 class="text-xl font-bold mb-4 text-cyan-400">Personal Details</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-300">
            <div>
              <span class="block text-xs text-gray-500">Name</span>
              {{ user.firstName }} {{ user.lastName }}
            </div>
            <div>
              <span class="block text-xs text-gray-500">Email</span>
              {{ user.email }}
            </div>
            @if (user.address) {
              <div class="md:col-span-2">
                <span class="block text-xs text-gray-500">Default Address</span>
                {{ user.address.street }}, {{ user.address.city }} {{ user.address.zip }}, {{ user.address.country }}
              </div>
            }
          </div>
        </div>

        <h2 class="text-xl font-bold mb-4">Order History</h2>
        @if (userOrders().length === 0) {
          <div class="text-gray-500 text-center py-8 bg-gray-800 rounded">No orders yet.</div>
        } @else {
          <div class="space-y-4">
            @for (order of userOrders(); track order.id) {
              <div class="bg-gray-800 border border-gray-700 rounded-lg p-4">
                <div class="flex justify-between items-start mb-4 border-b border-gray-700 pb-2">
                  <div>
                    <span class="font-mono text-sm text-cyan-400">{{ order.id }}</span>
                    <div class="text-xs text-gray-500">{{ order.date | date:'medium' }}</div>
                  </div>
                  <div class="text-right">
                    <span class="inline-block px-2 py-1 rounded text-xs font-bold"
                      [class.bg-yellow-900]="order.status === 'Open'"
                      [class.text-yellow-400]="order.status === 'Open'"
                      [class.bg-green-900]="order.status === 'Shipped'"
                      [class.text-green-400]="order.status === 'Shipped'"
                      [class.bg-blue-900]="order.status === 'Processing'"
                      [class.text-blue-400]="order.status === 'Processing'"
                      [class.bg-gray-700]="order.status === 'Delivered'">
                      {{ order.status }}
                    </span>
                    <div class="font-bold mt-1">{{ order.total | currency:'USD' }}</div>
                  </div>
                </div>
                <div class="space-y-2">
                  @for (item of order.items; track item.product.id) {
                    <div class="flex justify-between text-sm text-gray-400">
                      <span>{{ item.quantity }}x {{ item.product.name }}</span>
                      <span>{{ (item.product.price * item.quantity) | currency:'USD' }}</span>
                    </div>
                  }
                </div>
              </div>
            }
          </div>
        }

      }
    </div>
  `
})
export class ProfileComponent {
  authService = inject(AuthService);
  orderService = inject(OrderService);
  router = inject(Router);

  userOrders = computed(() => {
    const user = this.authService.currentUser();
    return user ? this.orderService.getUserOrders(user.id) : [];
  });

  constructor() {
    if (!this.authService.currentUser()) {
      this.router.navigate(['/login']);
    }
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
