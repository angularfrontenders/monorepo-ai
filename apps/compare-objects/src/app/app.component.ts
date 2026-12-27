import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { IModel } from './model/iModel';
import { ComparerService } from './comparer/comparer.service';
@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    imports: [JsonPipe]
})
export class AppComponent {
    private readonly _comparerService = inject(ComparerService);

    public title = 'Compare objects';
    public objectA: IModel = {
        id: 1,
        name: 'test46',
        age: 46
    };
    public objectB: IModel = {
        id: 2,
        name: 'test18',
        age: 18
    };
    public objectC: IModel = {
        id: 1,
        name: 'test46',
        age: 46
    };
    public resultEqualsAB = this._comparerService.equals(this.objectA, this.objectB);
    public resultEqualsAC = this._comparerService.equals(this.objectA, this.objectC);
}
