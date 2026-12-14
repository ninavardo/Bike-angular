import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appFocusBorder]',
  standalone: true
})
export class FocusBorderDirective {
  constructor(private element: ElementRef) {}

  @HostListener('focus')
  onFocus() {
    this.element.nativeElement.style.borderColor = '#151716';
  }

  @HostListener('blur')
  onBlur() {
    this.element.nativeElement.style.borderColor = '';
  }
}
