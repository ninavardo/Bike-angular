import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HoverZoomDirective } from '../../directives/hover-zoom.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, HoverZoomDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  @ViewChild('slider') slider!: ElementRef;

  categories = [
    {
      title: 'Electric Bikes',
      price: 'From €3.299',
      image: 'images/card-electric.jpg',
      category: 'electric',
      links: [
        { label: 'Electric Ivy Two', id: 2 },
        { label: 'Electric Ace Two', id: 1 }
      ]
    },
    {
      title: 'City Bikes',
      price: 'From €399',
      image: 'images/card-city.jpg',
      category: 'city',
      links: [
        { label: 'Women', id: 3 },
        { label: 'Men', id: 5 }
      ]
    },
    {
      title: "Kids' Bikes",
      price: 'From €119',
      image: 'images/card-kids.jpg',
      category: 'kids',
      links: []
    }
  ];

  slideLeft() {
    this.slider.nativeElement.scrollBy({ left: -400, behavior: 'smooth' });
  }

  slideRight() {
    this.slider.nativeElement.scrollBy({ left: 400, behavior: 'smooth' });
  }
}
