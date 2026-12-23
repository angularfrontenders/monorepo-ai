import { Component, ChangeDetectionStrategy } from '@angular/core';

import { RouterModule } from '@angular/router';

@Component({
    selector: 'af-navigation',
    imports: [RouterModule],
    templateUrl: './navigation.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './navigation.component.css'
})
export class NavigationComponent {}
