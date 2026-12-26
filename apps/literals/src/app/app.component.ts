import { Component } from '@angular/core';

import { TranslateModule } from './translate/translate.module';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    imports: [TranslateModule]
})
export class AppComponent {
    public get values(): Array<string | Date | number> {
        return ['ANGULARFRONTENDERS', 'fixed string', new Date(), 5000.5, 45.2];
    }
}
