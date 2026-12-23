import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-case3-outer',
    templateUrl: './case3-outer.component.html',
    styleUrls: ['./case3-outer.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class Case3OuterComponent {
    @Input() public id = '';

    public get resultId(): string {
        return `${this.id}_case3Inner`;
    }
}
