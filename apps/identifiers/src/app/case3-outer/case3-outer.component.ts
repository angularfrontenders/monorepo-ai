import { Component, input, computed } from '@angular/core';
import { Case3InnerComponent } from '../case3-inner/case3-inner.component';

@Component({
    selector: 'app-case3-outer',
    templateUrl: './case3-outer.component.html',
    styleUrls: ['./case3-outer.component.css'],
    imports: [Case3InnerComponent]
})
export class Case3OuterComponent {
    public id = input<string>('');
    public resultId = computed(() => `${this.id()}_case3Inner`);
}
