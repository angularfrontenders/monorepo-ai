import { Component, input } from '@angular/core';

import { InvisibleComponentDirective } from '@af/utils';

export type buttonType = 'primary' | 'secondary';

/**
 * Botón rectangular que contiene un texto indicando la acción. Además puede visualizarse de dos maneras para indicar su propósito:
 * primario o secundario.
 * @author Angular frontenders
 */
@Component({
    selector: 'af-text-button',
    templateUrl: './text-button.component.html',
    styleUrl: './text-button.component.scss',
    hostDirectives: [{ directive: InvisibleComponentDirective }]
})
export class TextButtonComponent {
    public label = input<string>('');
    public type = input<buttonType>('primary');
}
