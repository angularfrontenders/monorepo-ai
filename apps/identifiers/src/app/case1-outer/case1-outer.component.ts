import { Component, input } from '@angular/core';
import { Case1InnerComponent } from '../case1-inner/case1-inner.component';

@Component({
    selector: 'app-case1-outer',
    templateUrl: './case1-outer.component.html',
    styleUrls: ['./case1-outer.component.css'],
    imports: [Case1InnerComponent]
})
export class Case1OuterComponent {
    public id = input<string>('');
}
