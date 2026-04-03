import { Directive, ElementRef, HostListener, OnInit } from '@angular/core';

@Directive({
  selector: '[appProductCard]'
})
export class ProductCard implements OnInit {

  constructor(private el: ElementRef) { }

  ngOnInit() {
    this.el.nativeElement.style.backgroundColor = '#f5f5f5';
    this.el.nativeElement.style.border = '1px solid #ddd';
    this.el.nativeElement.style.borderRadius = '5px';
    this.el.nativeElement.style.boxShadow = '0 8px 16px rgba(0,0,0,0.2)';
    this.el.nativeElement.style.marginBottom = '20px';
    this.el.nativeElement.style.transition = 'all 0.3s ease';
    this.el.nativeElement.style.position = 'relative';
  }

  @HostListener('mouseenter') onMouseEnter() {
    this.el.nativeElement.style.transform = 'scale(1.05)';
    this.el.nativeElement.style.boxShadow = '0 8px 16px rgba(0,0,0,0.5)';
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.el.nativeElement.style.transform = 'scale(1)';
    this.el.nativeElement.style.boxShadow = '0 8px 16px rgba(0,0,0,0.2)';
  }
}
