import { Pipe, PipeTransform, inject } from '@angular/core';
import * as strategies from './strategies/index';

import { ResourcesService, ITextResource } from '../resources/resources.service';

@Pipe({
    name: 'translate',
    standalone: false
})
export class TranslatePipe implements PipeTransform {
    private _resourcesService = inject(ResourcesService);
    private _stringStrategy = inject(strategies.StringStrategy);
    private _resourceKeyStrategy = inject(strategies.ResourceKeyStrategy);
    private _dateStrategy = inject(strategies.DateStrategy);
    private _currencyStrategy = inject(strategies.CurrencyStrategy);
    private _numberStrategy = inject(strategies.NumberStrategy);

    private _strategies: Array<strategies.ITranslateStrategy> = [];

    public constructor() {
        this._strategies = [
            this._stringStrategy,
            this._resourceKeyStrategy,
            this._dateStrategy,
            this._currencyStrategy,
            this._numberStrategy
        ];
    }

    public transform(value: string, ...args: any[]): string {
        const resource: ITextResource = this._resourcesService.get(value);
        return resource.notFound ? value : this.format(resource.value, args[0]);
    }

    private format(value: string, args: any[]) {
        if (value) {
            (args || []).forEach((arg: any, index: number) => {
                const strategyFound: strategies.ITranslateStrategy = this._strategies.find((strategy: strategies.ITranslateStrategy) =>
                    strategy.canApply(index, value, arg)
                );

                if (strategyFound) {
                    value = strategyFound.apply(index, value, arg);
                }
            });
        }

        return value;
    }
}
