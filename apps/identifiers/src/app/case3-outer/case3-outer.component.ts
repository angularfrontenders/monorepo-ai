import { Component, input, computed } from '@angular/core';

@Component({
    selector: 'app-case3-outer',
    templateUrl: './case3-outer.component.html',
    styleUrls: ['./case3-outer.component.css'],
    standalone: false
})
export class Case3OuterComponent {
    public id = input<string>('');
    public resultId = computed(() => `${this.id()}_case3Inner`);
}
