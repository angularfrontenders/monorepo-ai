import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AppComponent {
    public get values(): Array<string | Date | number> {
        return ['ANGULARFRONTENDERS', 'fixed string', new Date(), 5000.5, 45.2];
    }
}
