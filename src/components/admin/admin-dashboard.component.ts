
import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';
import { DataService, Product } from '../../services/data.service';
import { OrderService, Order } from '../../services/order.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div class="max-w-7xl mx-auto">
        
        <!-- Header -->
        <div class="flex flex-col md:flex-row justify-between items-center mb-8 border-b border-gray-700 pb-4">
          <div>
            <h1 class="text-3xl font-bold text-cyan-400 font-mono tracking-tighter">FW SCRIPTS <span class="text-white text-lg">ADMIN</span></h1>
            <p class="text-gray-400">Welcome, <span class="text-white font-bold">Adam</span></p>
          </div>
          <button (click)="router.navigate(['/'])" class="mt-4 md:mt-0 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded text-sm transition border border-gray-700 hover:border-cyan-500">
            <i class="fa-solid fa-arrow-left"></i> Back to Shop
          </button>
        </div>

        <!-- Stats Cards -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div class="bg-gray-800 p-6 rounded-lg border-l-4 border-cyan-500 shadow-lg shadow-cyan-900/10">
            <div class="flex justify-between items-start">
              <div>
                <h3 class="text-gray-400 text-sm">Orders Today</h3>
                <p class="text-2xl font-bold mt-1">{{ todayOrders().length }}</p>
              </div>
              <i class="fa-solid fa-cart-shopping text-cyan-500 text-xl opacity-50"></i>
            </div>
          </div>
          <div class="bg-gray-800 p-6 rounded-lg border-l-4 border-green-500 shadow-lg shadow-green-900/10">
             <div class="flex justify-between items-start">
              <div>
                <h3 class="text-gray-400 text-sm">Total Revenue</h3>
                <p class="text-2xl font-bold mt-1">{{ totalRevenue() | currency:'USD' }}</p>
              </div>
              <i class="fa-solid fa-dollar-sign text-green-500 text-xl opacity-50"></i>
            </div>
          </div>
          <div class="bg-gray-800 p-6 rounded-lg border-l-4 border-yellow-500 shadow-lg shadow-yellow-900/10">
             <div class="flex justify-between items-start">
              <div>
                <h3 class="text-gray-400 text-sm">Open Orders</h3>
                <p class="text-2xl font-bold mt-1">{{ openOrdersCount() }}</p>
              </div>
              <i class="fa-solid fa-clock text-yellow-500 text-xl opacity-50"></i>
            </div>
          </div>
           <div class="bg-gray-800 p-6 rounded-lg border-l-4 border-purple-500 shadow-lg shadow-purple-900/10">
             <div class="flex justify-between items-start">
              <div>
                 <h3 class="text-gray-400 text-sm">Total Customers</h3>
                <p class="text-2xl font-bold mt-1">{{ customers().length }}</p>
              </div>
              <i class="fa-solid fa-users text-purple-500 text-xl opacity-50"></i>
            </div>
          </div>
        </div>

        <!-- Tabs -->
        <div class="flex overflow-x-auto space-x-1 mb-6 border-b border-gray-700 pb-1">
          <button (click)="activeTab.set('orders')" [class]="getTabClass('orders')">Orders</button>
          <button (click)="activeTab.set('products')" [class]="getTabClass('products')">Products</button>
          <button (click)="activeTab.set('categories')" [class]="getTabClass('categories')">Categories</button>
          <button (click)="activeTab.set('customers')" [class]="getTabClass('customers')">Customers</button>
          <button (click)="activeTab.set('settings')" [class]="getTabClass('settings')">Settings</button>
        </div>

        <!-- Orders View -->
        @if (activeTab() === 'orders') {
          <div class="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead class="bg-gray-900 text-xs uppercase text-gray-400">
                  <tr>
                    <th class="p-4">ID</th>
                    <th class="p-4">Date</th>
                    <th class="p-4">Customer</th>
                    <th class="p-4">Status</th>
                    <th class="p-4">Amount</th>
                    <th class="p-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-700">
                  @for (order of orderService.orders(); track order.id) {
                    <tr class="hover:bg-gray-700/50 transition group">
                      <td class="p-4 font-mono text-xs text-cyan-400">{{ order.id }}</td>
                      <td class="p-4 text-sm">{{ order.date | date:'short' }}</td>
                      <td class="p-4 text-sm">
                        <div class="font-bold text-white">{{ order.shippingAddress.firstName }} {{ order.shippingAddress.lastName }}</div>
                        <div class="text-xs text-gray-500">{{ order.shippingAddress.city }}, {{ order.shippingAddress.country }}</div>
                      </td>
                      <td class="p-4">
                        <select [ngModel]="order.status" (ngModelChange)="updateStatus(order.id, $event)" 
                          class="bg-gray-900 border border-gray-600 rounded text-xs p-2 focus:border-cyan-500 outline-none cursor-pointer"
                          [class.text-yellow-400]="order.status === 'Open'"
                          [class.text-blue-400]="order.status === 'Processing'"
                          [class.text-green-400]="order.status === 'Shipped'"
                        >
                          <option value="Open">Open</option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </td>
                      <td class="p-4 font-bold">{{ order.total | currency:'USD' }}</td>
                      <td class="p-4 text-right">
                        <button (click)="deleteOrder(order.id)" class="text-gray-500 hover:text-red-500 transition px-2" title="Delete Order">
                          <i class="fa-solid fa-trash"></i>
                        </button>
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        }

        <!-- Products View -->
        @if (activeTab() === 'products') {
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <!-- Add/Edit Product Form -->
            <div class="lg:col-span-1">
              <div class="bg-gray-800 p-6 rounded-lg border border-gray-700 sticky top-6">
                <h3 class="font-bold mb-4 text-lg border-b border-gray-700 pb-2">
                  {{ editingId() ? 'Edit Product' : 'Add Product' }}
                </h3>
                <form (ngSubmit)="saveProduct()" #productForm="ngForm" class="space-y-4">
                  <div>
                    <label class="block text-xs text-gray-400 mb-1">Product Name</label>
                    <input name="name" [(ngModel)]="newProduct.name" class="w-full bg-gray-900 border border-gray-600 rounded p-2 text-sm focus:border-cyan-500 outline-none" required>
                  </div>
                  <div class="grid grid-cols-2 gap-2">
                    <div>
                      <label class="block text-xs text-gray-400 mb-1">Price ($)</label>
                      <input name="price" type="number" [(ngModel)]="newProduct.price" class="w-full bg-gray-900 border border-gray-600 rounded p-2 text-sm focus:border-cyan-500 outline-none" required>
                    </div>
                    <div>
                      <label class="block text-xs text-gray-400 mb-1">Stock</label>
                       <input name="stock" type="number" [(ngModel)]="newProduct.stock" class="w-full bg-gray-900 border border-gray-600 rounded p-2 text-sm focus:border-cyan-500 outline-none">
                    </div>
                  </div>
                  <div>
                    <label class="block text-xs text-gray-400 mb-1">Category</label>
                    <select name="category" [(ngModel)]="newProduct.category" class="w-full bg-gray-900 border border-gray-600 rounded p-2 text-sm text-white focus:border-cyan-500 outline-none">
                       @for (cat of dataService.getCategories(); track cat) {
                          <option [value]="cat">{{ cat }}</option>
                       }
                    </select>
                  </div>
                  
                  <!-- Image Upload -->
                  <div>
                    <label class="block text-xs text-gray-400 mb-1">Product Images</label>
                    <div class="border-2 border-dashed border-gray-600 rounded-lg p-4 text-center hover:border-cyan-500 transition cursor-pointer relative">
                      <input type="file" multiple (change)="handleImageUpload($event)" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer">
                      <i class="fa-solid fa-cloud-arrow-up text-2xl text-gray-400 mb-2"></i>
                      <p class="text-xs text-gray-500">Click to upload images</p>
                    </div>
                    
                    <!-- Preview -->
                    @if (tempImages.length > 0) {
                      <div class="flex gap-2 mt-2 overflow-x-auto pb-2">
                        @for (img of tempImages; track img; let i = $index) {
                          <div class="relative flex-shrink-0 w-16 h-16">
                            <img [src]="img" class="w-full h-full object-cover rounded border border-gray-600">
                            <button type="button" (click)="removeTempImage(i)" class="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-[10px]">×</button>
                          </div>
                        }
                      </div>
                    }
                  </div>

                  <div>
                    <label class="block text-xs text-gray-400 mb-1">Description</label>
                    <textarea name="desc" [(ngModel)]="newProduct.description" rows="3" class="w-full bg-gray-900 border border-gray-600 rounded p-2 text-sm focus:border-cyan-500 outline-none"></textarea>
                  </div>
                  
                  <div class="flex gap-2 pt-2">
                    <button type="submit" class="flex-1 bg-green-600 hover:bg-green-500 text-white font-bold py-2 rounded transition">
                       {{ editingId() ? 'Save Changes' : 'Add Product' }}
                    </button>
                    @if (editingId()) {
                      <button type="button" (click)="cancelEdit()" class="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded transition">
                        Cancel
                      </button>
                    }
                  </div>
                </form>
              </div>
            </div>

            <!-- Product List -->
            <div class="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              @for (product of dataService.products(); track product.id) {
                <div class="bg-gray-800 border border-gray-700 p-4 rounded-lg flex gap-4 hover:border-gray-500 transition group relative">
                  <img [src]="product.images[0]" class="w-20 h-20 object-cover rounded bg-gray-900">
                  <div class="flex-1 min-w-0">
                    <h4 class="font-bold text-sm truncate">{{ product.name }}</h4>
                    <p class="text-xs text-gray-400">{{ product.category }}</p>
                    <div class="mt-2 flex justify-between items-center">
                      <span class="font-mono text-cyan-400">{{ product.price | currency:'USD' }}</span>
                      <span class="text-xs px-2 py-0.5 rounded bg-gray-700" [class.text-red-400]="product.stock < 10">{{ product.stock }} in stock</span>
                    </div>
                  </div>
                  
                  <div class="absolute top-2 right-2 flex gap-2">
                     <button (click)="startEdit(product)" class="bg-gray-900/80 hover:bg-blue-600 text-white p-2 rounded-lg transition shadow-lg border border-gray-700 hover:border-blue-500 z-10" title="Edit Product">
                        <i class="fa-solid fa-pen"></i>
                     </button>
                     <button (click)="deleteProduct(product.id)" class="bg-gray-900/80 hover:bg-red-600 text-white p-2 rounded-lg transition shadow-lg border border-gray-700 hover:border-red-500 z-10" title="Delete Product">
                        <i class="fa-solid fa-trash"></i>
                     </button>
                  </div>
                </div>
              }
            </div>
          </div>
        }

        <!-- Categories View -->
        @if (activeTab() === 'categories') {
          <div class="max-w-2xl">
            <div class="bg-gray-800 p-6 rounded-lg border border-gray-700 mb-6">
              <h3 class="font-bold mb-4">New Category</h3>
              <div class="flex gap-2">
                <input type="text" [(ngModel)]="newCategoryName" placeholder="Category Name" class="flex-1 bg-gray-900 border border-gray-600 rounded p-2 focus:border-cyan-500 outline-none">
                <button (click)="addCategory()" class="bg-cyan-600 hover:bg-cyan-500 text-white px-6 rounded font-bold">Create</button>
              </div>
            </div>

            <div class="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
              <ul class="divide-y divide-gray-700">
                @for (cat of dataService.getCategories(); track cat) {
                  <li class="p-4 flex justify-between items-center hover:bg-gray-700/30">
                    <span>{{ cat }}</span>
                    <button (click)="deleteCategory(cat)" class="text-gray-500 hover:text-red-500 transition p-2" title="Delete">
                      <i class="fa-solid fa-trash"></i>
                    </button>
                  </li>
                }
              </ul>
            </div>
          </div>
        }

        <!-- Customers View -->
        @if (activeTab() === 'customers') {
           <div class="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
            <table class="w-full text-left">
              <thead class="bg-gray-900 text-xs uppercase text-gray-400">
                <tr>
                  <th class="p-4">Name</th>
                  <th class="p-4">Email</th>
                  <th class="p-4">Member Since</th>
                  <th class="p-4">Role</th>
                  <th class="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-700">
                @for (user of customers(); track user.id) {
                  <tr class="hover:bg-gray-700/30">
                    <td class="p-4">{{ user.firstName }} {{ user.lastName }}</td>
                    <td class="p-4 text-gray-400">{{ user.email }}</td>
                    <td class="p-4 text-sm">{{ user.registeredAt | date:'mediumDate' }}</td>
                    <td class="p-4">
                      @if (user.isAdmin) {
                        <span class="text-xs bg-red-900 text-red-200 px-2 py-1 rounded">Admin</span>
                      } @else {
                        <span class="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">Customer</span>
                      }
                    </td>
                    <td class="p-4 text-right">
                       @if (!user.isAdmin) {
                         <button (click)="deleteUser(user.id)" class="text-gray-500 hover:text-red-500 transition px-2" title="Delete User">
                            <i class="fa-solid fa-trash"></i>
                         </button>
                       }
                    </td>
                  </tr>
                }
                @if (customers().length === 0) {
                  <tr><td colspan="5" class="p-4 text-center text-gray-500">No customers registered.</td></tr>
                }
              </tbody>
            </table>
           </div>
        }

        <!-- Settings View -->
        @if (activeTab() === 'settings') {
          <div class="max-w-2xl bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h3 class="font-bold text-lg mb-6 text-cyan-400 border-b border-gray-700 pb-2">Store Settings</h3>
            
            <div class="space-y-4">
              <div>
                <label class="block text-sm text-gray-400 mb-1">Store Name</label>
                <input type="text" value="FWScripts" class="w-full bg-gray-900 border border-gray-600 rounded p-2 text-white">
              </div>
               <div>
                <label class="block text-sm text-gray-400 mb-1">Contact Email</label>
                <input type="text" value="support@fwscripts.com" class="w-full bg-gray-900 border border-gray-600 rounded p-2 text-white">
              </div>
              <div>
                <label class="block text-sm text-gray-400 mb-1">Currency</label>
                <select class="w-full bg-gray-900 border border-gray-600 rounded p-2 text-white">
                  <option>USD ($)</option>
                  <option>EUR (€)</option>
                </select>
              </div>
               <div>
                <label class="block text-sm text-gray-400 mb-1">Maintenance Mode</label>
                <div class="flex items-center gap-2">
                  <div class="w-12 h-6 bg-gray-700 rounded-full relative cursor-pointer">
                    <div class="absolute left-1 top-1 w-4 h-4 bg-gray-400 rounded-full"></div>
                  </div>
                  <span class="text-sm text-gray-400">Disabled</span>
                </div>
              </div>
              <div class="pt-4">
                 <button class="bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-2 rounded font-bold shadow-lg shadow-cyan-900/30">Save Changes</button>
              </div>
            </div>
          </div>
        }

      </div>
    </div>
  `
})
export class AdminDashboardComponent implements OnInit {
  authService = inject(AuthService);
  router = inject(Router);
  dataService = inject(DataService);
  orderService = inject(OrderService);

  activeTab = signal<'orders' | 'products' | 'categories' | 'customers' | 'settings'>('orders');
  editingId = signal<string | null>(null);

  newCategoryName = '';
  tempImages: string[] = [];
  
  newProduct: Partial<Product> = {
    name: '',
    price: 0,
    category: 'Adapters',
    description: '',
    images: [],
    stock: 100,
    rating: 0,
    compatibility: []
  };

  ngOnInit() {
    if (!this.authService.isAdmin()) {
      this.router.navigate(['/']);
    }
  }

  getTabClass(tabName: string) {
    const baseClass = "px-4 py-2 text-sm font-medium rounded-t-lg transition-colors duration-200 ";
    return this.activeTab() === tabName 
      ? baseClass + "bg-gray-800 text-cyan-400 border-t border-x border-gray-700" 
      : baseClass + "text-gray-400 hover:text-white hover:bg-gray-800/50";
  }

  // Stats
  todayOrders = computed(() => {
    const today = new Date().toDateString();
    return this.orderService.orders().filter(o => new Date(o.date).toDateString() === today);
  });

  totalRevenue = computed(() => {
    return this.orderService.orders().reduce((acc, o) => acc + o.total, 0);
  });
  
  openOrdersCount = computed(() => {
    return this.orderService.orders().filter(o => o.status === 'Open').length;
  });

  customers = computed(() => this.authService.users());

  // Actions
  updateStatus(id: string, status: any) {
    this.orderService.updateStatus(id, status);
  }

  deleteOrder(id: string) {
    this.orderService.deleteOrder(id);
  }

  deleteProduct(id: string) {
    if (this.editingId() === id) {
      this.cancelEdit();
    }
    this.dataService.deleteProduct(id);
  }

  deleteUser(id: string) {
    this.authService.deleteUser(id);
  }

  handleImageUpload(event: any) {
    const files = event.target.files;
    if (files) {
      for (let i = 0; i < files.length; i++) {
        const reader = new FileReader();
        reader.onload = (e: any) => {
          this.tempImages.push(e.target.result);
        };
        reader.readAsDataURL(files[i]);
      }
    }
  }

  removeTempImage(index: number) {
    this.tempImages.splice(index, 1);
  }

  startEdit(product: Product) {
    this.editingId.set(product.id);
    this.newProduct = { ...product };
    this.tempImages = [...product.images];
    
    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelEdit() {
    this.editingId.set(null);
    this.newProduct = { 
      name: '', 
      price: 0, 
      category: 'Adapters', 
      description: '', 
      images: [], 
      stock: 100, 
      rating: 0,
      compatibility: []
    };
    this.tempImages = [];
  }

  saveProduct() {
    if (!this.newProduct.name) return;
    
    const finalImages = this.tempImages.length > 0 ? [...this.tempImages] : ['https://picsum.photos/400/400'];

    if (this.editingId()) {
      // Update existing
      const updatedProduct: Product = {
        id: this.editingId()!,
        name: this.newProduct.name!,
        price: this.newProduct.price!,
        category: this.newProduct.category!,
        description: this.newProduct.description!,
        images: finalImages,
        stock: this.newProduct.stock!,
        rating: this.newProduct.rating || 0, // Preserve rating if logic were better, but simple form here
        compatibility: this.newProduct.compatibility || []
      };
      
      this.dataService.updateProduct(updatedProduct);
      this.cancelEdit();

    } else {
      // Create New
      const product: Product = {
        id: Date.now().toString(),
        name: this.newProduct.name!,
        price: this.newProduct.price!,
        category: this.newProduct.category || 'Adapters',
        description: this.newProduct.description || '',
        images: finalImages,
        stock: this.newProduct.stock || 0,
        rating: 0,
        compatibility: []
      };
      
      this.dataService.addProduct(product);
      this.cancelEdit();
    }
  }

  addCategory() {
    if (this.newCategoryName) {
      this.dataService.addCategory(this.newCategoryName);
      this.newCategoryName = '';
    }
  }

  deleteCategory(cat: string) {
    this.dataService.deleteCategory(cat);
  }
}
