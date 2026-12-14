import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appHoverZoom]',
  standalone: true
})
export class HoverZoomDirective {
  @Input() zoomSize = 1.06;

  constructor(private element: ElementRef) {
    this.element.nativeElement.style.transition = 'transform 0.5s';
  }

  @HostListener('mouseenter')
  onMouseEnter() {
    this.element.nativeElement.style.transform = 'scale(' + this.zoomSize + ')';
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.element.nativeElement.style.transform = 'scale(1)';
  }
}
