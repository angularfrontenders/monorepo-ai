import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { ICreateHeaderCommand } from './iCreateHeaderCommand';
import { IResultCommand } from '../../../iResultCommand';

const httpOptions = {
    headers: new HttpHeaders({
        'Content-Type': 'application/json',
        Authorization: 'my-auth-token'
    })
};

@Injectable({
    providedIn: 'root'
})
export class CreateHeaderCommandDataService {
    private _httpClient = inject(HttpClient);

    private readonly url: string = 'http://localhost/invoice/createHeader';

    public send(command: ICreateHeaderCommand): Promise<IResultCommand | undefined> {
        return this._httpClient.post<IResultCommand>(this.url, command, httpOptions).toPromise();
    }
}
