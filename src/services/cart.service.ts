
import { Injectable, signal, computed, inject } from '@angular/core';
import { Product } from './data.service';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartKey = 'fwscripts_cart';
  items = signal<CartItem[]>([]);

  total = computed(() => {
    return this.items().reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  });

  itemCount = computed(() => {
    return this.items().reduce((acc, item) => acc + item.quantity, 0);
  });

  constructor() {
    // Load cart from LocalStorage on init
    const storedCart = localStorage.getItem(this.cartKey);
    if (storedCart) {
      this.items.set(JSON.parse(storedCart));
    }
  }

  private saveCart() {
    localStorage.setItem(this.cartKey, JSON.stringify(this.items()));
  }

  addToCart(product: Product) {
    if (product.stock <= 0) return;

    this.items.update(current => {
      const existing = current.find(i => i.product.id === product.id);
      
      if (existing) {
        // Check if adding one more exceeds stock
        if (existing.quantity + 1 > product.stock) {
          return current; // Do nothing if stock limit reached
        }
        return current.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      
      return [...current, { product, quantity: 1 }];
    });
    this.saveCart();
  }

  removeFromCart(productId: string) {
    this.items.update(current => current.filter(i => i.product.id !== productId));
    this.saveCart();
  }

  updateQuantity(productId: string, quantity: number) {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }
    
    this.items.update(current => 
      current.map(i => {
        if (i.product.id === productId) {
           // Prevent increasing beyond stock
           if (quantity > i.product.stock) {
             return i; 
           }
           return { ...i, quantity };
        }
        return i;
      })
    );
    this.saveCart();
  }

  clearCart() {
    this.items.set([]);
    this.saveCart();
  }
}
