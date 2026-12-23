import { Component, inject, ChangeDetectionStrategy } from '@angular/core';

// Services
import { ModelService } from './pattern/invoice/services/model.service';
import { InvoiceInvokerService } from './pattern/invoice/invoker/invoice-invoker.service';
import { ModifyTotalAmountCommandService } from './pattern/invoice/commands/modify-total-amount/modify-total-amount-command.service';
// Interfaces

import { IInvoice } from './pattern/iInvoice';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AppComponent {
    private _modelService = inject(ModelService);
    private _invoiceInvokerService = inject(InvoiceInvokerService);
    private _modifyTotalAmountCommandService = inject(ModifyTotalAmountCommandService);

    title = 'Command pattern';

    public invoice: IInvoice;

    public constructor() {
        this.invoice = this._modelService.create();
    }

    public async totalAmountBlur($event: any): Promise<void> {
        this._invoiceInvokerService.setCommand(this._modifyTotalAmountCommandService);
        await this._invoiceInvokerService.invoke();
    }
}
