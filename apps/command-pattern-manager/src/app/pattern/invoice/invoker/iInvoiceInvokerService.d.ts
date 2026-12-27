import { IInvokerService } from '../../iInvokerService';
import { CommandName } from '../commands/commands';
import { IResultCommand } from '../../iResultCommand';

export interface IInvoiceInvokerService extends IInvokerService {
    invokeInvoiceCommand(commandName: CommandName): Promise<IResultCommand | undefined> | never;
}
