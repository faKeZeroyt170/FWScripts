
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="max-w-4xl mx-auto px-4 py-12">
      <h2 class="text-3xl font-bold mb-8 flex items-center gap-3">
        <i class="fa-solid fa-cart-shopping text-cyan-400"></i> Shopping Cart
      </h2>

      @if (cartService.items().length === 0) {
        <div class="text-center py-16 bg-gray-800 rounded-lg border border-gray-700">
          <p class="text-xl text-gray-400 mb-4">Your cart is empty.</p>
          <a routerLink="/shop" class="inline-block bg-cyan-600 text-white px-6 py-2 rounded hover:bg-cyan-500 transition">
            Shop Now
          </a>
        </div>
      } @else {
        <div class="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
          <ul class="divide-y divide-gray-700">
            @for (item of cartService.items(); track item.product.id) {
              <li class="p-6 flex flex-col sm:flex-row items-center gap-4">
                <img [src]="item.product.images[0]" class="w-20 h-20 object-cover rounded bg-gray-700">
                
                <div class="flex-1 text-center sm:text-left">
                  <h3 class="font-bold text-lg">{{ item.product.name }}</h3>
                  <p class="text-sm text-gray-400">{{ item.product.category }}</p>
                </div>

                <div class="flex items-center gap-3 bg-gray-900 rounded px-2">
                  <button (click)="cartService.updateQuantity(item.product.id, item.quantity - 1)" class="p-2 text-gray-400 hover:text-white">-</button>
                  <span class="w-8 text-center">{{ item.quantity }}</span>
                  <button (click)="cartService.updateQuantity(item.product.id, item.quantity + 1)" class="p-2 text-gray-400 hover:text-white">+</button>
                </div>

                <div class="w-24 text-right font-bold text-cyan-400">
                  {{ (item.product.price * item.quantity) | currency:'USD' }}
                </div>

                <button (click)="cartService.removeFromCart(item.product.id)" class="text-red-500 hover:text-red-400 p-2">
                  <i class="fa-solid fa-trash"></i>
                </button>
              </li>
            }
          </ul>
          
          <div class="p-6 bg-gray-900 border-t border-gray-700 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div class="text-sm text-gray-400">
              * Shipping calculated at checkout
            </div>
            <div class="text-right">
              <div class="text-sm text-gray-400 mb-1">Total</div>
              <div class="text-3xl font-bold text-white mb-4">{{ cartService.total() | currency:'USD' }}</div>
              <a routerLink="/checkout" class="inline-block w-full sm:w-auto text-center bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-3 rounded font-bold shadow-lg shadow-cyan-900/50 transition">
                Checkout
              </a>
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class CartComponent {
  cartService = inject(CartService);
}
