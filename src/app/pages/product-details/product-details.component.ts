import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Bike } from '../../models/bike';
import { BikeService } from '../../services/bike.service';
import { CartService } from '../../services/cart.service';
import { BikeCardComponent } from '../../components/bike-card/bike-card.component';
import { HoverZoomDirective } from '../../directives/hover-zoom.directive';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, RouterLink, BikeCardComponent, HoverZoomDirective],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit {
  bike: Bike | undefined;
  selectedColor = '';
  added = false;
  relatedBikes: Bike[] = [];

  features = [
    {
      title: 'Removable long-range battery',
      text: 'Recharge anytime, anywhere. Our in-house developed battery is built to go the distance. With a powerful 540 Wh and an impressive range of up to 120km, you will have the freedom to explore without worrying about running out of power.',
      image: 'images/feature-battery.jpg'
    },
    {
      title: 'Gates® belt drive',
      text: 'The Gates Carbon Belt drive is a game-changer. Made from premium quality carbon, it offers unmatched durability and strength. You will never have to worry about oiling your chain again.',
      image: 'images/feature-belt.jpg'
    },
    {
      title: 'LED brake light',
      text: 'When commuting, safety is priority. Our brake light activates instantly and illuminates brightly upon pressing the brakes, so other drivers and commuters are immediately notified of your intention to slow down.',
      image: 'images/feature-brake.jpg'
    },
    {
      title: 'Safety tracking',
      text: 'In case you find yourself in an uncertain situation, simply press the button on your handlebar to alert your loved ones of your live location and feel more secure.',
      image: 'images/feature-tracking.jpg'
    }
  ];

  specs = {
    frame: [
      { label: 'Frame', value: 'Coated aluminium with integrated battery case' },
      { label: 'Paint', value: 'PPG Powder Coating 2K' },
      { label: 'Weight', value: 'Frame 26 kg, Battery 3 kg' },
      { label: 'Rider Height', value: '164-184cm' }
    ],
    components: [
      { label: 'Motor', value: 'Bafang 36v 250W / Torq + Rotation Sensor, max torque of 65 Nm' },
      { label: 'Battery', value: 'Removable Smart Battery / 36Vdc, 540 WH, 60-120 km range' },
      { label: 'Gears', value: 'Enviolo TR / Pro 44T Stepless Automatic Shifting' },
      { label: 'Display', value: 'Veloretti built-in display' },
      { label: 'Brakes', value: 'Shimano MT200 hydraulic disc brakes' },
      { label: 'Belt', value: 'Gates Carbon Beltdrive / 122T CDX' }
    ],
    accessories: [
      { label: 'Abus plug', value: 'In-chain lock 140 cm' },
      { label: 'Front carrier', value: 'AVS front carrier 480g, capacity 10 kg' },
      { label: 'Basket', value: 'AVS basket 1.33kg, capacity 10 kg' },
      { label: 'Cargo basket', value: 'AVS cargo basket 1.7kg, capacity 10 kg' }
    ]
  };

  constructor(
    private route: ActivatedRoute,
    private bikeService: BikeService,
    private cartService: CartService
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.bike = this.bikeService.getBikeById(id);

      if (this.bike) {
        this.selectedColor = this.bike.colors[0];
        this.relatedBikes = this.bikeService
          .getBikesByCategory(this.bike.category)
          .filter(b => b.id !== id)
          .slice(0, 2);
      }
    });
  }

  chooseColor(color: string) {
    this.selectedColor = color;
  }

  addToCart() {
    if (!this.bike) {
      return;
    }
    this.cartService.addToCart(this.bike, this.selectedColor);
    this.added = true;
    setTimeout(() => {
      this.added = false;
    }, 2000);
  }
}
