import { Directive, ElementRef, AfterViewInit } from '@angular/core';

@Directive({
  selector: '[appScrollReveal]',
  standalone: true
})
export class ScrollRevealDirective implements AfterViewInit {
  constructor(private el: ElementRef) { }

  ngAfterViewInit() {
    console.log('ScrollRevealDirective initialized on', this.el.nativeElement.tagName);

    // Immediate reveal for Hero section to ensure it's visible initially
    if (this.el.nativeElement.tagName.toLowerCase() === 'app-hero') {
      setTimeout(() => {
        this.el.nativeElement.classList.add('reveal-active');
      }, 100);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          console.log('Revealing', this.el.nativeElement.tagName);
          this.el.nativeElement.classList.add('reveal-active');
          observer.unobserve(this.el.nativeElement);
        }
      });
    }, {
      threshold: 0.01,
      rootMargin: '0px 0px -50px 0px'
    });

    observer.observe(this.el.nativeElement);
  }
}
