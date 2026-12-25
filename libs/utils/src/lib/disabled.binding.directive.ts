import { Directive, input } from '@angular/core';

@Directive({
    selector: '[afBDisabled]',
    host: {
        '[attr.disabled]': 'afBDisabled() || undefined'
    }
})
export class DisabledBindingDirective {
    public afBDisabled = input.required<boolean>();
}
