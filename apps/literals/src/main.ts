import { LOCALE_ID, inject, importProvidersFrom, provideAppInitializer, provideZoneChangeDetection } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeES from '@angular/common/locales/es';
import { bootstrapApplication } from '@angular/platform-browser';

import { AppComponent } from './app/app.component';
import { ResourcesModule } from './app/resources/resources.module';
import { ResourcesService } from './app/resources/resources.service';

registerLocaleData(localeES, 'es-ES');

bootstrapApplication(AppComponent, {
    providers: [
        provideZoneChangeDetection(),
        importProvidersFrom(ResourcesModule),
        { provide: LOCALE_ID, useValue: 'es-ES' },
        provideAppInitializer(() => inject(ResourcesService).load())
    ]
}).catch((err) => console.error(err));
