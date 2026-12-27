export interface ICommandService {
    execute(): Promise<IResultCommand | undefined>;
}
