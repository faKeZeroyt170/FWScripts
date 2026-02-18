
import { Injectable, signal } from '@angular/core';
import { CartItem } from './cart.service';

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  zip: string;
  country: string;
  phone: string;
  email: string;
}

export interface Order {
  id: string;
  userId: string | null; // null for guest (though we force login mostly)
  items: CartItem[];
  total: number;
  shippingAddress: ShippingAddress;
  status: 'Open' | 'Processing' | 'Shipped' | 'Delivered';
  date: Date;
  supplier: string; // Dropshipping supplier
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  private ordersKey = 'fwscripts_orders';
  orders = signal<Order[]>([]);

  constructor() {
    const stored = localStorage.getItem(this.ordersKey);
    if (stored) {
      this.orders.set(JSON.parse(stored));
    }
  }

  createOrder(items: CartItem[], total: number, address: ShippingAddress, userId: string | null) {
    const newOrder: Order = {
      id: 'ORD-' + Math.floor(Math.random() * 100000),
      userId,
      items,
      total,
      shippingAddress: address,
      status: 'Open',
      date: new Date(),
      supplier: 'Global Gaming Supply Co.' // Mock Supplier
    };

    this.orders.update(o => [newOrder, ...o]);
    this.saveOrders();
    return newOrder;
  }

  updateStatus(orderId: string, status: Order['status']) {
    this.orders.update(orders => 
      orders.map(o => o.id === orderId ? { ...o, status } : o)
    );
    this.saveOrders();
  }

  deleteOrder(id: string) {
    this.orders.update(orders => orders.filter(o => o.id !== id));
    this.saveOrders();
  }

  private saveOrders() {
    localStorage.setItem(this.ordersKey, JSON.stringify(this.orders()));
  }

  getUserOrders(userId: string) {
    return this.orders().filter(o => o.userId === userId);
  }
}
