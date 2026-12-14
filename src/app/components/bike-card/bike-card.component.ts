import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Bike } from '../../models/bike';
import { CartService } from '../../services/cart.service';
import { HoverZoomDirective } from '../../directives/hover-zoom.directive';

@Component({
  selector: 'app-bike-card',
  standalone: true,
  imports: [CommonModule, RouterLink, HoverZoomDirective],
  templateUrl: './bike-card.component.html',
  styleUrl: './bike-card.component.css'
})
export class BikeCardComponent {
  @Input() bike!: Bike;
  selectedColor = '';
  added = false;

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.selectedColor = this.bike.colors[0];
  }

  chooseColor(color: string) {
    this.selectedColor = color;
  }

  buyNow() {
    this.cartService.addToCart(this.bike, this.selectedColor);
    this.added = true;
    setTimeout(() => {
      this.added = false;
    }, 1500);
  }
}
