
import { Injectable, signal, computed } from '@angular/core';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  images: string[]; // Changed from single image string to array
  rating: number;
  stock: number;
  compatibility: string[];
}

@Injectable({ providedIn: 'root' })
export class DataService {
  private productsKey = 'fwscripts_products';
  private categoriesKey = 'fwscripts_categories';
  
  // Initial Mock Data (English & Multiple Images)
  private initialProducts: Product[] = [
    {
      id: '1',
      name: 'Chronus Zen 2.0 Adapter',
      description: 'The ultimate controller adapter for pro gamers. Scripting support and No-Recoil functions included.',
      price: 99.99,
      category: 'Adapters',
      images: [
        'https://picsum.photos/400/400?random=1',
        'https://picsum.photos/400/400?random=11',
        'https://picsum.photos/400/400?random=12'
      ],
      rating: 4.8,
      stock: 50,
      compatibility: ['PS5', 'Xbox Series X', 'PC']
    },
    {
      id: '2',
      name: 'Neon Grip Pro',
      description: 'Anti-slip controller grips with LED accents for maximum control.',
      price: 19.99,
      category: 'Accessories',
      images: [
        'https://picsum.photos/400/400?random=2',
        'https://picsum.photos/400/400?random=21'
      ],
      rating: 4.5,
      stock: 120,
      compatibility: ['DualSense', 'Xbox Controller']
    },
    {
      id: '3',
      name: 'StreamMaster 4K Capture',
      description: 'Lag-free 4K capture card for professional streamers.',
      price: 149.50,
      category: 'Capture Cards',
      images: ['https://picsum.photos/400/400?random=3'],
      rating: 4.9,
      stock: 15,
      compatibility: ['PC', 'Mac', 'Consoles']
    },
    {
      id: '4',
      name: 'HyperHub 7-in-1',
      description: 'Massive USB hub with RGB. Perfect for gaming setups.',
      price: 45.00,
      category: 'USB Hubs',
      images: ['https://picsum.photos/400/400?random=4'],
      rating: 4.2,
      stock: 30,
      compatibility: ['Universal']
    },
    {
      id: '5',
      name: 'Tactical Audio Commander',
      description: 'External DAC for footstep tracking and surround sound.',
      price: 79.90,
      category: 'Audio',
      images: ['https://picsum.photos/400/400?random=5'],
      rating: 4.7,
      stock: 25,
      compatibility: ['PC', 'PS5']
    }
  ];

  products = signal<Product[]>([]);
  categories = signal<string[]>(['Adapters', 'Accessories', 'Capture Cards', 'USB Hubs', 'Audio']);

  constructor() {
    this.loadData();
  }

  private loadData() {
    // Products
    const storedProducts = localStorage.getItem(this.productsKey);
    if (storedProducts) {
      this.products.set(JSON.parse(storedProducts));
    } else {
      this.products.set(this.initialProducts);
      this.saveProducts();
    }

    // Categories
    const storedCategories = localStorage.getItem(this.categoriesKey);
    if (storedCategories) {
      this.categories.set(JSON.parse(storedCategories));
    }
  }

  saveProducts() {
    localStorage.setItem(this.productsKey, JSON.stringify(this.products()));
  }
  
  saveCategories() {
    localStorage.setItem(this.categoriesKey, JSON.stringify(this.categories()));
  }

  addProduct(product: Product) {
    this.products.update(p => [...p, product]);
    this.saveProducts();
  }

  updateProduct(updatedProduct: Product) {
    this.products.update(products => 
      products.map(p => p.id === updatedProduct.id ? updatedProduct : p)
    );
    this.saveProducts();
  }

  deleteProduct(id: string) {
    this.products.update(products => products.filter(p => p.id !== id));
    this.saveProducts();
  }

  reduceStock(productId: string, quantity: number) {
    this.products.update(products => 
      products.map(p => {
        if (p.id === productId) {
          return { ...p, stock: Math.max(0, p.stock - quantity) };
        }
        return p;
      })
    );
    this.saveProducts();
  }

  addCategory(category: string) {
    if (!this.categories().includes(category)) {
      this.categories.update(c => [...c, category]);
      this.saveCategories();
    }
  }

  deleteCategory(category: string) {
    this.categories.update(c => c.filter(item => item !== category));
    this.saveCategories();
  }

  getCategories() {
    return this.categories();
  }
}
