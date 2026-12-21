import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { IModifyTotalAmountCommand } from './iModifyTotalAmountCommand';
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
export class ModifyTotalAmountCommandDataService {
    private _httpClient = inject(HttpClient);

    private readonly url: string = 'http://localhost/invoice/modifyTotalAmount';

    public send(command: IModifyTotalAmountCommand): Promise<IResultCommand> {
        return this._httpClient.post<IResultCommand>(this.url, command, httpOptions).toPromise();
    }
}
