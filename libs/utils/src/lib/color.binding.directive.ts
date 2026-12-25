import { Directive, input } from '@angular/core';

@Directive({
    selector: 'a[afBColor], button[afBColor]',
    host: {
        '[style.color]': 'afBColor()',
        '(click)': 'onClick()'
    }
})
export class ColorBindingDirective {
    public afBColor = input.required<string>();

    public onClick(): void {
        console.log('clicked!');
    }
}
