import { Directive } from '@angular/core';

@Directive({
    selector: '[afInvisibleFlex]',
    host: {
        'style': 'display: contents'
    }
})
export class InvisibleComponentDirective {}
