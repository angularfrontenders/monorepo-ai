import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-case2-inner',
    templateUrl: './case2-inner.component.html',
    styleUrls: ['./case2-inner.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class Case2InnerComponent {
    @Input() public id = '';
}
