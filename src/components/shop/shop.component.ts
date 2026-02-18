
import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DataService, Product } from '../../services/data.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 py-8">
      <div class="flex flex-col md:flex-row gap-8">
        
        <!-- Sidebar Filters -->
        <div class="w-full md:w-64 flex-shrink-0">
          <div class="bg-gray-800 p-4 rounded-lg sticky top-24 border border-gray-700">
            <h3 class="font-bold text-lg mb-4 text-cyan-400">Filters</h3>
            
            <div class="mb-6">
              <label class="block text-sm font-medium mb-2">Search</label>
              <input type="text" [(ngModel)]="searchQuery" class="w-full bg-gray-900 border border-gray-600 rounded p-2 text-sm focus:border-cyan-500 focus:outline-none" placeholder="Product name...">
            </div>

            <div class="mb-6">
              <label class="block text-sm font-medium mb-2">Category</label>
              <div class="space-y-2">
                <label class="flex items-center space-x-2 cursor-pointer">
                  <input type="radio" name="category" [value]="'All'" [(ngModel)]="selectedCategory" class="text-cyan-500 focus:ring-cyan-500 bg-gray-900 border-gray-600">
                  <span class="text-sm text-gray-300">All</span>
                </label>
                @for (cat of dataService.getCategories(); track cat) {
                  <label class="flex items-center space-x-2 cursor-pointer">
                    <input type="radio" name="category" [value]="cat" [(ngModel)]="selectedCategory" class="text-cyan-500 focus:ring-cyan-500 bg-gray-900 border-gray-600">
                    <span class="text-sm text-gray-300">{{ cat }}</span>
                  </label>
                }
              </div>
            </div>

            <div class="mb-6">
              <label class="block text-sm font-medium mb-2">Max Price: {{ maxPrice() }}$</label>
              <input type="range" min="0" max="500" [(ngModel)]="maxPrice" class="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-500">
            </div>
          </div>
        </div>

        <!-- Product Grid -->
        <div class="flex-1">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-bold">Products</h2>
            <span class="text-gray-400 text-sm">{{ filteredProducts().length }} results</span>
          </div>

          @if (filteredProducts().length === 0) {
            <div class="text-center py-12 text-gray-500 bg-gray-800 rounded-lg border border-dashed border-gray-600">
              No products found.
            </div>
          } @else {
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              @for (product of filteredProducts(); track product.id) {
                <div class="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 hover:border-cyan-500 transition hover:shadow-lg relative group">
                  <div class="aspect-w-16 aspect-h-9 bg-gray-700 relative">
                    <img [src]="product.images[0]" class="w-full h-48 object-cover">
                    @if (product.stock <= 0) {
                      <div class="absolute inset-0 bg-black/70 flex items-center justify-center">
                        <span class="text-white font-bold border border-white px-3 py-1 uppercase tracking-widest text-xs">Sold Out</span>
                      </div>
                    }
                  </div>
                  <div class="p-4">
                    <div class="flex justify-between items-start">
                      <div>
                        <h3 class="text-lg font-bold text-white">{{ product.name }}</h3>
                        <p class="text-xs text-gray-400">{{ product.category }}</p>
                      </div>
                      <div class="flex text-yellow-500 text-xs">
                        <i class="fa-solid fa-star"></i>
                        <span class="ml-1">{{ product.rating }}</span>
                      </div>
                    </div>
                    <p class="text-sm text-gray-400 mt-2 line-clamp-2">{{ product.description }}</p>
                    <div class="mt-4 flex items-center justify-between">
                      <span class="text-xl font-bold text-cyan-400">{{ product.price | currency:'USD' }}</span>
                      
                      @if (product.stock > 0) {
                        <button (click)="cartService.addToCart(product); $event.stopPropagation()" class="bg-cyan-600 hover:bg-cyan-500 text-white px-3 py-1 rounded transition">
                          Add to Cart
                        </button>
                      } @else {
                        <button disabled class="bg-gray-700 text-gray-500 px-3 py-1 rounded cursor-not-allowed border border-gray-600">
                          Out of Stock
                        </button>
                      }
                    </div>
                    <a [routerLink]="['/product', product.id]" class="absolute inset-0"></a>
                    <div class="absolute bottom-4 right-4 z-10 pointer-events-none"></div>
                  </div>
                </div>
              }
            </div>
          }
        </div>
      </div>
    </div>
  `
})
export class ShopComponent {
  dataService = inject(DataService);
  cartService = inject(CartService);

  searchQuery = signal('');
  selectedCategory = signal('All');
  maxPrice = signal(500);

  filteredProducts = computed(() => {
    return this.dataService.products().filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(this.searchQuery().toLowerCase());
      const matchesCategory = this.selectedCategory() === 'All' || p.category === this.selectedCategory();
      const matchesPrice = p.price <= this.maxPrice();
      return matchesSearch && matchesCategory && matchesPrice;
    });
  });
}
