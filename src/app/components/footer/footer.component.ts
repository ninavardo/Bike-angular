import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ScrollTopDirective } from '../../directives/scroll-top.directive';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ScrollTopDirective],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  newsletterEmail = '';
  agreed = false;
  subscribed = false;

  exploreLinks = ['Electric bikes', 'City bikes', "Kids' bikes", 'Accessories', 'Outlet', 'Business', 'Insurance Electric', 'Size guide'];
  aboutLinks = ['About us', 'Journal', 'Reviews', 'Press', 'Jobs'];
  helpLinks = ['Contact', 'FAQ', 'Delivery', 'Assembly & manuals', 'Payment options', 'Privacy policy', 'Terms & conditions'];

  onSubscribe(form: NgForm) {
    if (form.invalid) {
      return;
    }
    this.subscribed = true;
    form.resetForm();
    this.agreed = false;
  }
}
