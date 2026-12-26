import { Component, input } from '@angular/core';

@Component({
    selector: 'app-case1-outer',
    templateUrl: './case1-outer.component.html',
    styleUrls: ['./case1-outer.component.css'],
    standalone: false
})
export class Case1OuterComponent {
    public id = input<string>('');
}
