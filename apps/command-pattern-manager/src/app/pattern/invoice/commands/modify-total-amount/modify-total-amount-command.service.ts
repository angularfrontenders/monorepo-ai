import { Injectable, inject } from '@angular/core';

// Services
import { ModelService } from '../../services/model.service';
import { ValidatorService } from '../../services/validator.service';
import { ModifyTotalAmountCommandBuilderService } from './modify-total-amount-command-builder.service';
import { ModifyTotalAmountCommandDataService } from './modify-total-amount-command-data.service';

// Interfaces
import { ICommandService } from '../../../iCommandService';
import { IResultCommand } from '../../../iResultCommand';
import { IInvoice } from '../../../iInvoice';
import { IModifyTotalAmountCommand } from './iModifyTotalAmountCommand';
import { CommandName } from '../commands';

@Injectable({
    providedIn: 'root'
})
export class ModifyTotalAmountCommandService implements ICommandService {
    private _modelService = inject(ModelService);
    private _validatorService = inject(ValidatorService);
    private _modifyTotalAmountCommandBuilderService = inject(ModifyTotalAmountCommandBuilderService);
    private _modifyTotalAmountCommandDataService = inject(ModifyTotalAmountCommandDataService);

    public getCommandName = () => CommandName.ModifyTotalAmount;

    public async execute(): Promise<IResultCommand | undefined> {
        let result: IResultCommand | undefined = undefined;
        // Get model
        const invoice: IInvoice = this._modelService.getModel();
        // Validate model
        if (this._validatorService.validate(invoice).length === 0) {
            // Build command
            const command: IModifyTotalAmountCommand = this._modifyTotalAmountCommandBuilderService.build(invoice);
            // Send command
            try {
                result = await this._modifyTotalAmountCommandDataService.send(command);
            } catch (error) {
                console.log('Error', error);
            }
        }
        return result;
    }
}
