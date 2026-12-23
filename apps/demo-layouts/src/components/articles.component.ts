import { Component, ChangeDetectionStrategy } from '@angular/core';

import { RouterModule } from '@angular/router';

@Component({
    selector: 'af-articles',
    imports: [RouterModule],
    templateUrl: './articles.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './articles.component.css'
})
export class ArticlesComponent {}
