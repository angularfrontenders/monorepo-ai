import { ApplicationConfig, provideBrowserGlobalErrorListeners, LOCALE_ID, inject, provideAppInitializer } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import { provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import localeES from '@angular/common/locales/es';

import { appRoutes } from './app.routes';
import { DataService } from './resources/data.service';
import { ResourcesService } from './resources/resources.service';

registerLocaleData(localeES, 'es-ES');

export const appConfig: ApplicationConfig = {
    providers: [
        provideBrowserGlobalErrorListeners(),
        provideRouter(appRoutes),
        provideHttpClient(withXhr(), withInterceptorsFromDi()),
        DataService,
        ResourcesService,
        { provide: LOCALE_ID, useValue: 'es-ES' },
        provideAppInitializer(() => inject(ResourcesService).load())
    ]
};
