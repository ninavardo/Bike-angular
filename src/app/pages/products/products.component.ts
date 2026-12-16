import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Bike } from '../../models/bike';
import { BikeService } from '../../services/bike.service';
import { BikeCardComponent } from '../../components/bike-card/bike-card.component';
import { FocusBorderDirective } from '../../directives/focus-border.directive';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, BikeCardComponent, FocusBorderDirective],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit {
  allBikes: Bike[] = [];
  shownBikes: Bike[] = [];
  selectedCategory = 'all';
  searchText = '';
  sortBy = 'default';

  categories = [
    { label: 'All', value: 'all' },
    { label: 'Electric', value: 'electric' },
    { label: 'City', value: 'city' },
    { label: 'Kids', value: 'kids' }
  ];

  constructor(
    private bikeService: BikeService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.allBikes = this.bikeService.getBikes();

    this.route.queryParams.subscribe(params => {
      this.selectedCategory = params['category'] || 'all';
      this.filterBikes();
    });
  }

  chooseCategory(value: string) {
    this.router.navigate(['/products'], { queryParams: { category: value } });
  }

  filterBikes() {
    let result = this.bikeService.getBikesByCategory(this.selectedCategory);

    if (this.searchText.trim() !== '') {
      const text = this.searchText.toLowerCase();
      result = result.filter(bike => bike.name.toLowerCase().includes(text));
    }

    if (this.sortBy === 'low') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (this.sortBy === 'high') {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    this.shownBikes = result;
  }
}
