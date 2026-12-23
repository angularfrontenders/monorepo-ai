import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-case1-outer',
    templateUrl: './case1-outer.component.html',
    styleUrls: ['./case1-outer.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class Case1OuterComponent {
    @Input() public id = '';
}
