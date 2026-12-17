import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/cart-item';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
  orderPlaced = false;

  constructor(public cartService: CartService) {}

  increase(item: CartItem) {
    this.cartService.changeQuantity(item, 1);
  }

  decrease(item: CartItem) {
    this.cartService.changeQuantity(item, -1);
  }

  remove(item: CartItem) {
    this.cartService.removeFromCart(item);
  }

  checkout() {
    this.cartService.clearCart();
    this.orderPlaced = true;
  }
}
