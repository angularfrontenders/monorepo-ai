import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ContextService } from './pattern/context.service';
import { IConfiguration } from './pattern/iConfiguration';
import { ClimateZone } from './pattern/climate';

interface IClimateZone {
    id: ClimateZone;
    name: string;
}

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    imports: [FormsModule]
})
export class AppComponent {
    private _contextService = inject(ContextService);

    public title = 'Strategy pattern';
    public configuration: IConfiguration = {
        humidity: 0,
        zone: ClimateZone.Dry
    };
    public zones: Array<IClimateZone> = [
        { id: ClimateZone.Dry, name: 'dry' },
        { id: ClimateZone.SubHumid, name: 'sub-humid' },
        { id: ClimateZone.Humid, name: 'humid' }
    ];

    public click(): void {
        this._contextService.applyStrategy(this.configuration);
    }
}
