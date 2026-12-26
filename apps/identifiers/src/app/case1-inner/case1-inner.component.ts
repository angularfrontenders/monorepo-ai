import { Component, input } from '@angular/core';

@Component({
    selector: 'app-case1-inner',
    templateUrl: './case1-inner.component.html',
    styleUrls: ['./case1-inner.component.css']
})
export class Case1InnerComponent {
    public id = input<string>('');
}
