import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

// Services
import { ModelService } from './pattern/invoice/services/model.service';
import { InvoiceInvokerService } from './pattern/invoice/invoker/invoice-invoker.service';
import { ModifyTotalAmountCommandService } from './pattern/invoice/commands/modify-total-amount/modify-total-amount-command.service';
// Interfaces

import { IInvoice } from './pattern/iInvoice';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    imports: [FormsModule]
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

    public async totalAmountBlur($event: FocusEvent): Promise<void> {
        this._invoiceInvokerService.setCommand(this._modifyTotalAmountCommandService);
        await this._invoiceInvokerService.invoke();
    }
}
