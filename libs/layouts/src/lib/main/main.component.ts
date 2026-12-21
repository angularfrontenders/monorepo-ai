import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
    selector: 'af-main-layout',
    imports: [],
    templateUrl: './main.component.html',
    styleUrl: './main.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MainLayoutComponent {}
