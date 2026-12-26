import { Component, input } from '@angular/core';

@Component({
    selector: 'app-case3-inner',
    templateUrl: './case3-inner.component.html',
    styleUrls: ['./case3-inner.component.css'],
    standalone: false
})
export class Case3InnerComponent {
    public id = input<string>('');
}
