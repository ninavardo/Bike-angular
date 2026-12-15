import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HoverZoomDirective } from '../../directives/hover-zoom.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, HoverZoomDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {}
