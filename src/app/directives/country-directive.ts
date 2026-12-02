import { Directive, input, signal } from '@angular/core';

@Directive({
  selector: '[appCountryDirective]',
  host : {
    '(mouseenter)':'isHovered.set(true)',
    '(mouseleave)':'isHovered.set(false)',
    '[style.background-color]': 'isHovered() ? (color() || "purple") : null',
  }
})
export class CountryDirective {
  protected isHovered = signal(false);
  color = input('', {alias: 'appCountryDirective'});
}
