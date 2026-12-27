import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CurrencyPipe, DatePipe, DecimalPipe } from '@angular/common';

import { TranslatePipe } from './translate.pipe';
import * as strategies from './strategies/index';

@NgModule({
    exports: [TranslatePipe],
    imports: [CommonModule, TranslatePipe],
    providers: [
        DatePipe,
        CurrencyPipe,
        DecimalPipe,
        strategies.CurrencyStrategy,
        strategies.DateStrategy,
        strategies.NumberStrategy,
        strategies.ResourceKeyStrategy,
        strategies.StringStrategy
    ]
})
export class TranslateModule {}
