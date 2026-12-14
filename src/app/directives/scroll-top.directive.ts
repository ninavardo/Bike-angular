import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appScrollTop]',
  standalone: true
})
export class ScrollTopDirective {
  @HostListener('click')
  goToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
