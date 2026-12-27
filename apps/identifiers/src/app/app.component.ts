import { Component } from '@angular/core';
import { Case1OuterComponent } from './case1-outer/case1-outer.component';
import { Case2OuterComponent } from './case2-outer/case2-outer.component';
import { Case3OuterComponent } from './case3-outer/case3-outer.component';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    imports: [Case1OuterComponent, Case2OuterComponent, Case3OuterComponent]
})
export class AppComponent {
    public title = 'identifiers';
}
