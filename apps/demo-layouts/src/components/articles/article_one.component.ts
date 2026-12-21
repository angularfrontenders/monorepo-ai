import { Component } from '@angular/core';

import { ArticleLayoutComponent } from '@af/layouts';

@Component({
    selector: 'af-article-one',
    imports: [ArticleLayoutComponent],
    templateUrl: './article_one.component.html',
    styleUrl: './article_one.component.css'
})
export class ArticleOneComponent {}
