import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LOCALE_ID } from '@angular/core';

@Injectable()
export class DataService {
    private _locale = inject(LOCALE_ID);
    private _httpClient = inject(HttpClient);

    private readonly _baseUrl: string = 'http://localhost:3000';

    public getResources() {
        return this._httpClient.get(`${this._baseUrl}/${this._locale}`);
    }
}
