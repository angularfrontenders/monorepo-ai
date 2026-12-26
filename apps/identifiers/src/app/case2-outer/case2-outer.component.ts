import { Component, input, computed } from '@angular/core';

@Component({
    selector: 'app-case2-outer',
    templateUrl: './case2-outer.component.html',
    styleUrls: ['./case2-outer.component.css'],
    standalone: false
})
export class Case2OuterComponent {
    public id = input<string>('');
    public resultId = computed(() => `${this.id()}_case2Inner`);
}
