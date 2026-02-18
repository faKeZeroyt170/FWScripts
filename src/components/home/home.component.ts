
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DataService } from '../../services/data.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <!-- Hero Section -->
    <div class="relative bg-gray-900 overflow-hidden">
      <div class="absolute inset-0">
        <img src="https://picsum.photos/1920/1080?blur=4" class="w-full h-full object-cover opacity-20">
        <div class="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
      </div>
      <div class="relative max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <h1 class="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
          <span class="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 neon-text">NEXT LEVEL</span>
          GAMING
        </h1>
        <p class="mt-4 max-w-2xl text-xl text-gray-300">
          The best adapters, scripts, and accessories for your unfair advantage.
        </p>
        <div class="mt-10 flex gap-4">
          <a routerLink="/shop" class="px-8 py-3 border border-transparent text-base font-medium rounded-md text-black bg-cyan-400 hover:bg-cyan-500 md:py-4 md:text-lg transition shadow-[0_0_15px_rgba(34,211,238,0.5)]">
            Shop Now
          </a>
          <a routerLink="/register" class="px-8 py-3 border border-gray-500 text-base font-medium rounded-md text-white hover:bg-gray-800 md:py-4 md:text-lg transition">
            Sign Up
          </a>
        </div>
      </div>
    </div>

    <!-- Features -->
    <div class="py-16 bg-gray-800">
      <div class="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div class="p-6 bg-gray-700 rounded-lg bg-opacity-50">
          <i class="fa-solid fa-bolt text-4xl text-cyan-400 mb-4"></i>
          <h3 class="text-xl font-bold mb-2">Instant Delivery</h3>
          <p class="text-gray-400">Automated dropshipping system for the fastest possible shipping.</p>
        </div>
        <div class="p-6 bg-gray-700 rounded-lg bg-opacity-50">
          <i class="fa-solid fa-shield-halved text-4xl text-cyan-400 mb-4"></i>
          <h3 class="text-xl font-bold mb-2">Secure Payments</h3>
          <p class="text-gray-400">Encrypted transactions via PayPal Buyer Protection.</p>
        </div>
        <div class="p-6 bg-gray-700 rounded-lg bg-opacity-50">
          <i class="fa-solid fa-headset text-4xl text-cyan-400 mb-4"></i>
          <h3 class="text-xl font-bold mb-2">24/7 Support</h3>
          <p class="text-gray-400">Our team of experts helps you with setup and config.</p>
        </div>
      </div>
    </div>

    <!-- Featured Products -->
    <div class="py-16 max-w-7xl mx-auto px-4">
      <h2 class="text-3xl font-bold mb-8 border-l-4 border-cyan-400 pl-4">Bestsellers</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        @for (product of dataService.products().slice(0, 4); track product.id) {
          <div class="group relative bg-gray-800 rounded-lg overflow-hidden border border-gray-700 hover:border-cyan-500 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-900/50">
            <div class="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-700 xl:aspect-w-7 xl:aspect-h-8 relative">
              <img [src]="product.images[0]" class="h-48 w-full object-cover object-center group-hover:scale-110 transition-transform duration-500">
              @if (product.stock <= 0) {
                 <div class="absolute inset-0 bg-black/70 flex items-center justify-center z-10">
                    <span class="text-white font-bold border border-white px-3 py-1 uppercase tracking-widest text-xs">Sold Out</span>
                 </div>
              }
            </div>
            <div class="p-4">
              <h3 class="text-lg font-medium text-white mb-1">{{ product.name }}</h3>
              <p class="text-sm text-gray-400 mb-2">{{ product.category }}</p>
              <div class="flex items-center justify-between mt-4">
                <span class="text-cyan-400 font-bold text-xl">{{ product.price | currency:'USD' }}</span>
                @if (product.stock > 0) {
                  <button (click)="cartService.addToCart(product)" class="bg-gray-700 hover:bg-cyan-600 text-white p-2 rounded-full transition z-20 relative">
                    <i class="fa-solid fa-cart-plus"></i>
                  </button>
                } @else {
                   <button disabled class="bg-gray-900 text-gray-600 p-2 rounded-full cursor-not-allowed z-20 relative border border-gray-700">
                    <i class="fa-solid fa-ban"></i>
                  </button>
                }
              </div>
            </div>
            <!-- Overlay Link -->
            <a [routerLink]="['/product', product.id]" class="absolute inset-0 z-0"></a>
          </div>
        }
      </div>
    </div>
  `
})
export class HomeComponent {
  dataService = inject(DataService);
  cartService = inject(CartService);
}
