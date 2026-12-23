import { Component, OnInit, inject, ChangeDetectionStrategy } from '@angular/core';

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
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AppComponent implements OnInit {
    private _contextService = inject(ContextService);

    title = 'Strategy pattern';
    configuration: IConfiguration = {
        humidity: 0,
        zone: ClimateZone.Dry
    };
    zones = Array<IClimateZone>();

    ngOnInit(): void {
        this.zones = Array<IClimateZone>();
        this.zones.push({ id: ClimateZone.Dry, name: 'dry' });
        this.zones.push({ id: ClimateZone.SubHumid, name: 'sub-humid' });
        this.zones.push({ id: ClimateZone.Humid, name: 'humid' });
    }

    public click(): void {
        this._contextService.applyStrategy(this.configuration);
    }
}
