
import { Component, inject, computed, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { DataService } from '../../services/data.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (product()) {
      <div class="max-w-7xl mx-auto px-4 py-12">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          <!-- Image Gallery -->
          <div class="space-y-4">
            <div class="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 shadow-lg shadow-cyan-900/20 aspect-square relative">
              <img [src]="selectedImage()" class="absolute inset-0 w-full h-full object-cover">
              @if (product()!.stock <= 0) {
                 <div class="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <span class="text-white text-3xl font-bold border-4 border-white px-8 py-4 uppercase tracking-widest -rotate-12">Sold Out</span>
                 </div>
              }
            </div>
            
            @if (product()!.images.length > 1) {
              <div class="flex gap-4 overflow-x-auto pb-2">
                @for (img of product()!.images; track img) {
                  <button 
                    (click)="selectedImage.set(img)"
                    class="w-20 h-20 flex-shrink-0 rounded-md overflow-hidden border-2 transition"
                    [class.border-cyan-500]="selectedImage() === img"
                    [class.border-gray-700]="selectedImage() !== img"
                  >
                    <img [src]="img" class="w-full h-full object-cover">
                  </button>
                }
              </div>
            }
          </div>

          <!-- Info -->
          <div>
            <div class="mb-4">
              <span class="text-cyan-400 text-sm font-bold uppercase tracking-wider">{{ product()?.category }}</span>
              <h1 class="text-4xl font-bold mt-2 mb-2">{{ product()?.name }}</h1>
              <div class="flex items-center gap-4 text-sm text-gray-400">
                <div class="flex text-yellow-400">
                  @for (star of [1,2,3,4,5]; track star) {
                     <i class="fa-solid fa-star"></i>
                  }
                </div>
                <span>{{ product()?.rating }} / 5.0 (24 Reviews)</span>
              </div>
            </div>

            <p class="text-3xl font-bold text-white mb-6">{{ product()?.price | currency:'USD' }}</p>

            <div class="prose prose-invert mb-8">
              <p class="text-gray-300 leading-relaxed">{{ product()?.description }}</p>
            </div>

            <div class="bg-gray-800 p-4 rounded mb-8 border border-gray-700">
              <h3 class="font-bold text-sm mb-2 text-gray-400">Compatibility</h3>
              <div class="flex flex-wrap gap-2">
                @for (comp of product()?.compatibility; track comp) {
                  <span class="bg-gray-700 text-xs px-2 py-1 rounded border border-gray-600">{{ comp }}</span>
                }
                @if (!product()?.compatibility || product()?.compatibility?.length === 0) {
                    <span class="text-gray-500 text-xs">Universal</span>
                }
              </div>
            </div>

            <div class="flex gap-4">
              @if (product()!.stock > 0) {
                <button (click)="cartService.addToCart(product()!)" class="flex-1 bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-4 rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.5)] transition transform hover:-translate-y-1">
                  Add to Cart
                </button>
              } @else {
                 <button disabled class="flex-1 bg-gray-700 text-gray-400 border border-gray-600 font-bold py-4 rounded-lg cursor-not-allowed">
                  Out of Stock
                </button>
              }
              
              <button class="w-16 bg-gray-800 border border-gray-600 rounded-lg flex items-center justify-center hover:bg-gray-700">
                <i class="fa-regular fa-heart text-gray-400"></i>
              </button>
            </div>
            
            <div class="mt-8 text-xs text-gray-500 flex gap-6">
              @if (product()!.stock > 0) {
                <span class="flex items-center gap-2"><i class="fa-solid fa-check text-green-500"></i> In Stock ({{ product()?.stock }})</span>
                <span class="flex items-center gap-2"><i class="fa-solid fa-truck-fast"></i> 2-3 Day Shipping (US)</span>
              } @else {
                 <span class="flex items-center gap-2 text-red-400"><i class="fa-solid fa-circle-xmark"></i> Currently Unavailable</span>
              }
            </div>
          </div>
        </div>
      </div>
    } @else {
      <div class="text-center py-20">Product not found...</div>
    }
  `
})
export class ProductDetailComponent {
  private route = inject(ActivatedRoute);
  private dataService = inject(DataService);
  cartService = inject(CartService);

  selectedImage = signal('');

  product = computed(() => {
    const id = this.route.snapshot.paramMap.get('id');
    return this.dataService.products().find(p => p.id === id);
  });

  constructor() {
    effect(() => {
      const p = this.product();
      if (p && p.images.length > 0) {
        this.selectedImage.set(p.images[0]);
      }
    });
  }
}
