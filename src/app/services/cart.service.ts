import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Bike } from '../models/bike';
import { CartItem } from '../models/cart-item';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  items: CartItem[] = [];
  private countSubject = new BehaviorSubject<number>(0);
  count$ = this.countSubject.asObservable();

  constructor() {
    const saved = localStorage.getItem('cartItems');
    if (saved) {
      this.items = JSON.parse(saved);
    }
    this.updateCount();
  }

  addToCart(bike: Bike, color: string) {
    const found = this.items.find(item => item.bike.id === bike.id && item.color === color);
    if (found) {
      found.quantity++;
    } else {
      this.items.push({ bike: bike, color: color, quantity: 1 });
    }
    this.saveCart();
  }

  removeFromCart(item: CartItem) {
    this.items = this.items.filter(i => i !== item);
    this.saveCart();
  }

  changeQuantity(item: CartItem, amount: number) {
    item.quantity += amount;
    if (item.quantity < 1) {
      this.removeFromCart(item);
      return;
    }
    this.saveCart();
  }

  getTotal(): number {
    let total = 0;
    for (let item of this.items) {
      total += item.bike.price * item.quantity;
    }
    return total;
  }

  clearCart() {
    this.items = [];
    this.saveCart();
  }

  private saveCart() {
    localStorage.setItem('cartItems', JSON.stringify(this.items));
    this.updateCount();
  }

  private updateCount() {
    let count = 0;
    for (let item of this.items) {
      count += item.quantity;
    }
    this.countSubject.next(count);
  }
}
