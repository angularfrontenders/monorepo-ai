import { Injectable, inject } from '@angular/core';
import * as strategies from './strategies/index';
import { IConfiguration } from './iConfiguration';

@Injectable()
export class ContextService {
    private _strategies = inject<Array<strategies.IStrategy>>(strategies.StrategyToken);

    public applyStrategy(value: IConfiguration): void {
        const strategiesFounded: Array<strategies.IStrategy> = this._strategies
            .filter((strategy: strategies.IStrategy) => {
                return strategy.canApply(value);
            })
            .sort((strategyA: strategies.IStrategy, _strategyB: strategies.IStrategy) => {
                return strategyA.order(value);
            });

        (strategiesFounded || []).forEach((strategy: strategies.IStrategy) => {
            strategy.apply(value);
        });
    }
}
