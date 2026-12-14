import { Injectable } from '@angular/core';
import { Bike } from '../models/bike';

@Injectable({
  providedIn: 'root'
})
export class BikeService {
  private bikes: Bike[] = [
    {
      id: 1,
      name: 'Electric Ace',
      tag: 'Two',
      category: 'electric',
      gender: 'Men',
      price: 3299,
      riderHeight: '173-200cm',
      description: 'The Ace Two is a high frame electric bike with advanced technology and safety features. Rider height between 173 and 200cm.',
      image: 'images/ace-two.png',
      colors: ['#000000', '#555555', '#d8d5c4', '#efe6d2']
    },
    {
      id: 2,
      name: 'Electric Ivy',
      tag: 'Two',
      category: 'electric',
      gender: 'Women',
      price: 3299,
      riderHeight: '164-184cm',
      description: 'The Ivy Two is a step-through frame electric bike combining design, advanced technology, and safety features. Rider height between 164 and 184cm.',
      image: 'images/ivy-two.png',
      colors: ['#000000', '#555555', '#d8d5c4', '#efe6d2']
    },
    {
      id: 3,
      name: 'Caféracer',
      tag: '',
      category: 'city',
      gender: 'Women',
      price: 399,
      riderHeight: '155-185cm',
      description: 'A classic city bike with a low step-through frame. Easy to hop on and off, perfect for your daily commute.',
      image: 'images/caferacer-women.png',
      colors: ['#1c1c1c', '#d8d5c4']
    },
    {
      id: 4,
      name: 'Robyn',
      tag: '',
      category: 'city',
      gender: 'Women',
      price: 399,
      riderHeight: '155-185cm',
      description: 'The Robyn has a lower tube, which makes it easy to step through. Style and performance together.',
      image: 'images/robyn.png',
      colors: ['#d8d5c4', '#6d7a5a']
    },
    {
      id: 5,
      name: 'Caféracer',
      tag: '',
      category: 'city',
      gender: 'Men',
      price: 429,
      riderHeight: '170-195cm',
      description: 'Modern clean design with great quality. Made for your daily city commute.',
      image: 'images/caferacer-men.png',
      colors: ['#1c1c1c', '#6d7a5a']
    },
    {
      id: 6,
      name: 'Berlin',
      tag: '',
      category: 'city',
      gender: 'Men',
      price: 449,
      riderHeight: '170-195cm',
      description: 'The Berlin is a timeless city bike for those who like to ride light and have a craving for nostalgia.',
      image: 'images/berlin.png',
      colors: ['#1c1c1c', '#d8d5c4']
    },
    {
      id: 7,
      name: 'Mini Rider',
      tag: '',
      category: 'kids',
      gender: 'Kids',
      price: 119,
      riderHeight: '80-110cm',
      description: 'A light and safe bike for the youngest riders, ages 1,5 to 8.',
      image: 'images/kids-bike.png',
      colors: ['#d8d5c4', '#e8a33d']
    }
  ];

  getBikes(): Bike[] {
    return this.bikes;
  }

  getBikeById(id: number): Bike | undefined {
    return this.bikes.find(bike => bike.id === id);
  }

  getBikesByCategory(category: string): Bike[] {
    if (category === 'all') {
      return this.bikes;
    }
    return this.bikes.filter(bike => bike.category === category);
  }
}
