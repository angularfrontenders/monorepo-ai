import { Injectable, inject } from '@angular/core';

import { IInvoiceInvokerService } from './iInvoiceInvokerService';
import { ICommandService } from '../../iCommandService';
import { InvokerService } from '../../invoker/invoker.service';
import { CommandName } from '../commands/commands';
import { CommandManagerService } from '../command-manager/command-manager.service';
import { IResultCommand } from '../../iResultCommand';

@Injectable({
    providedIn: 'root'
})
export class InvoiceInvokerService extends InvokerService implements IInvoiceInvokerService {
    private _commandManagerService = inject(CommandManagerService);

    public async invokeInvoiceCommand(commandName: CommandName): Promise<IResultCommand | undefined> | never {
        const command: ICommandService | undefined = this._commandManagerService.getCommand(commandName);
        if (!command) {
            throw new Error('No command found!');
        }
        this.setCommand(command);
        const result = await this.invoke();
        return result;
    }
}
