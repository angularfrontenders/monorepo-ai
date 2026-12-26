import { Component, input, computed } from '@angular/core';
import { Case2InnerComponent } from '../case2-inner/case2-inner.component';

@Component({
    selector: 'app-case2-outer',
    templateUrl: './case2-outer.component.html',
    styleUrls: ['./case2-outer.component.css'],
    imports: [Case2InnerComponent]
})
export class Case2OuterComponent {
    public id = input<string>('');
    public resultId = computed(() => `${this.id()}_case2Inner`);
}
