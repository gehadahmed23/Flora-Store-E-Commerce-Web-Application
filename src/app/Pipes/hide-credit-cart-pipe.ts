import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'hideCreditCart'
})
export class HideCreditCartPipe implements PipeTransform {

  transform(value: string, ...args: unknown[]): string {
    if (!value) return '';

    const cleaned = value.replace(/\s+/g, '');

    const hiddenPart = '**** - **** - ****';
    const lastFour = cleaned.substring(12);

    return `${hiddenPart} - ${lastFour}`;
  }

}
