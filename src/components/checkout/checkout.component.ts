
import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { OrderService, ShippingAddress } from '../../services/order.service';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 py-12">
      <h1 class="text-3xl font-bold mb-8">Checkout</h1>

      @if (cartService.items().length === 0 && !orderPlaced) {
        <div class="text-red-400">Your cart is empty.</div>
      } @else if (orderPlaced) {
        <div class="bg-gray-800 p-8 rounded-lg border border-green-500 text-center animate-pulse">
          <i class="fa-solid fa-circle-check text-6xl text-green-500 mb-4"></i>
          <h2 class="text-2xl font-bold mb-2">Order Successful!</h2>
          <p class="text-gray-300 mb-6">Your order has been forwarded to our dropshipping center.</p>
          <button (click)="router.navigate(['/profile'])" class="bg-cyan-600 text-white px-6 py-2 rounded">Go to Orders</button>
        </div>
      } @else {
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          <!-- Shipping Form -->
          <div>
            <h2 class="text-xl font-bold mb-6 border-b border-gray-700 pb-2">Shipping Address</h2>
            <form [formGroup]="checkoutForm" class="space-y-4">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm text-gray-400 mb-1">First Name</label>
                  <input formControlName="firstName" type="text" class="w-full bg-gray-900 border border-gray-700 rounded p-2 focus:border-cyan-500 outline-none">
                </div>
                <div>
                  <label class="block text-sm text-gray-400 mb-1">Last Name</label>
                  <input formControlName="lastName" type="text" class="w-full bg-gray-900 border border-gray-700 rounded p-2 focus:border-cyan-500 outline-none">
                </div>
              </div>
              
              <div>
                <label class="block text-sm text-gray-400 mb-1">Street Address</label>
                <input formControlName="street" type="text" class="w-full bg-gray-900 border border-gray-700 rounded p-2 focus:border-cyan-500 outline-none">
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm text-gray-400 mb-1">ZIP / Postal Code</label>
                  <input formControlName="zip" type="text" class="w-full bg-gray-900 border border-gray-700 rounded p-2 focus:border-cyan-500 outline-none">
                </div>
                <div>
                  <label class="block text-sm text-gray-400 mb-1">City</label>
                  <input formControlName="city" type="text" class="w-full bg-gray-900 border border-gray-700 rounded p-2 focus:border-cyan-500 outline-none">
                </div>
              </div>

              <div>
                <label class="block text-sm text-gray-400 mb-1">Country</label>
                <select formControlName="country" class="w-full bg-gray-900 border border-gray-700 rounded p-2 focus:border-cyan-500 outline-none text-white">
                  <option value="USA">United States</option>
                  <option value="Canada">Canada</option>
                  <option value="UK">United Kingdom</option>
                  <option value="Germany">Germany</option>
                  <option value="Australia">Australia</option>
                </select>
              </div>

              <div>
                <label class="block text-sm text-gray-400 mb-1">Email (for confirmation)</label>
                <input formControlName="email" type="email" class="w-full bg-gray-900 border border-gray-700 rounded p-2 focus:border-cyan-500 outline-none">
              </div>

              <div>
                <label class="block text-sm text-gray-400 mb-1">Phone Number</label>
                <input formControlName="phone" type="tel" class="w-full bg-gray-900 border border-gray-700 rounded p-2 focus:border-cyan-500 outline-none">
              </div>
            </form>
          </div>

          <!-- Payment & Summary -->
          <div>
            <div class="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h3 class="text-xl font-bold mb-4">Summary</h3>
              <div class="space-y-2 mb-6 text-sm text-gray-300">
                <div class="flex justify-between">
                  <span>Subtotal</span>
                  <span>{{ cartService.total() | currency:'USD' }}</span>
                </div>
                <div class="flex justify-between">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div class="border-t border-gray-600 my-2 pt-2 flex justify-between font-bold text-white text-lg">
                  <span>Total</span>
                  <span class="text-cyan-400">{{ cartService.total() | currency:'USD' }}</span>
                </div>
              </div>

              <h3 class="text-lg font-bold mb-4">Payment Method</h3>
              
              <!-- PayPal Simulation -->
              <div class="space-y-3">
                 <button 
                  [disabled]="checkoutForm.invalid || isProcessing"
                  (click)="payWithPayPal()"
                  class="w-full bg-[#0070ba] hover:bg-[#003087] text-white font-bold py-3 rounded relative flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition">
                  @if (isProcessing) {
                    <i class="fa-solid fa-spinner fa-spin"></i> Processing...
                  } @else {
                    <i class="fa-brands fa-paypal"></i> PayPal Checkout
                  }
                 </button>
                 <div class="text-center text-xs text-gray-500 mt-2">
                   Secure payment via PayPal REST API Simulation
                 </div>
              </div>
            </div>
          </div>

        </div>
      }
    </div>
  `
})
export class CheckoutComponent {
  cartService = inject(CartService);
  orderService = inject(OrderService);
  authService = inject(AuthService);
  dataService = inject(DataService);
  router = inject(Router);
  fb: FormBuilder = inject(FormBuilder);

  orderPlaced = false;
  isProcessing = false;

  checkoutForm: FormGroup;

  constructor() {
    const user = this.authService.currentUser();
    this.checkoutForm = this.fb.group({
      firstName: [user?.firstName || '', Validators.required],
      lastName: [user?.lastName || '', Validators.required],
      street: [user?.address?.street || '', Validators.required],
      city: [user?.address?.city || '', Validators.required],
      zip: [user?.address?.zip || '', Validators.required],
      country: [user?.address?.country || 'USA', Validators.required],
      email: [user?.email || '', [Validators.required, Validators.email]],
      phone: ['', Validators.required]
    });
  }

  payWithPayPal() {
    if (this.checkoutForm.invalid) return;

    this.isProcessing = true;

    // Simulate Network Delay and PayPal API call
    setTimeout(() => {
      const shippingAddress: ShippingAddress = this.checkoutForm.value;
      const user = this.authService.currentUser();
      
      this.orderService.createOrder(
        this.cartService.items(),
        this.cartService.total(),
        shippingAddress,
        user ? user.id : null
      );
      
      // Reduce Stock
      this.cartService.items().forEach(item => {
        this.dataService.reduceStock(item.product.id, item.quantity);
      });

      // Save user address for future use if logged in
      if (user) {
         this.authService.updateUserAddress(user.id, {
            street: shippingAddress.street,
            city: shippingAddress.city,
            zip: shippingAddress.zip,
            country: shippingAddress.country
         });
      }

      this.cartService.clearCart();
      this.isProcessing = false;
      this.orderPlaced = true;
    }, 2000);
  }
}
