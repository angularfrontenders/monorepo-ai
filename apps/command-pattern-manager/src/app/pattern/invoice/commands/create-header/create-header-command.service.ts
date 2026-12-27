import { Injectable, inject } from '@angular/core';

// Services
import { ModelService } from '../../services/model.service';
import { ValidatorService } from '../../services/validator.service';
import { CreateHeaderCommandBuilderService } from './create-header-command-builder.service';
import { CreateHeaderCommandDataService } from './create-header-command-data.service';
// Interfaces
import { IInvoice } from '../../../iInvoice';
import { ICommandService } from '../../../iCommandService';
import { ICreateHeaderCommand } from './iCreateHeaderCommand';
import { IResultCommand } from '../../../iResultCommand';
import { CommandName } from '../commands';

@Injectable({
    providedIn: 'root'
})
export class CreateHeaderCommandService implements ICommandService {
    private _modelService = inject(ModelService);
    private _validatorService = inject(ValidatorService);
    private _createHeaderCommandBuilderService = inject(CreateHeaderCommandBuilderService);
    private _createHeaderCommandDataService = inject(CreateHeaderCommandDataService);

    public getCommandName = () => CommandName.CreateHeader;

    public async execute(): Promise<IResultCommand | undefined> {
        let result: IResultCommand | undefined = undefined;
        // Get model
        const invoice: IInvoice = this._modelService.getModel();

        // Validate model
        if (this._validatorService.validate(invoice).length === 0) {
            // Build command
            const command: ICreateHeaderCommand = this._createHeaderCommandBuilderService.build(invoice);
            // Send command
            try {
                result = await this._createHeaderCommandDataService.send(command);
            } catch (error) {
                console.log('Error', error);
            }
        }
        return result;
    }
}
