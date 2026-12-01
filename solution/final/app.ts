import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PriceTick, PriceTicker } from './price-ticker';
import { OPENING_PRICES, Stock, STOCKS } from './stocks';

@Component({
  selector: 'app-root',
  imports: [DecimalPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  // Dependencies: services this component uses.
  private readonly priceTicker = inject(PriceTicker);

  // Each stock gets its own price signal. They are created here, not in stocks.ts,
  // so every component instance has its own and prices never leak between them.
  protected readonly stocks = signal<readonly Stock[]>(
    STOCKS.map((stock) => ({ ...stock, price: signal(OPENING_PRICES[stock.symbol]) })),
  );

  // State: the things the user can change.
  protected readonly searchText = signal('');
  protected readonly gainersOnly = signal(false);

  // Derived values: calculated from other signals, never set by hand.
  protected readonly filtered = computed(() => {
    const query = this.searchText().trim().toLowerCase();
    const gainersOnly = this.gainersOnly();

    return this.stocks().filter((stock) => {
      const matchesSearch =
        stock.symbol.toLowerCase().includes(query) || stock.name.toLowerCase().includes(query);
      let matchesToggle = true; // checkbox off: keep every stock
      if (gainersOnly) {
        matchesToggle = stock.change > 0; // checkbox on: keep gainers only
      }

      return matchesSearch && matchesToggle;
    });
  });

  protected readonly count = computed(() => this.filtered().length);

  protected readonly averageChange = computed(() => {
    const count = this.count();

    // 0 / 0 is NaN, so handle the empty list first.
    if (count === 0) {
      return 0;
    }

    const total = this.filtered().reduce((sum, stock) => sum + stock.change, 0);
    return total / count;
  });

  constructor() {
    // takeUntilDestroyed() stops the subscription when the component is destroyed.
    this.priceTicker.ticks$
      .pipe(takeUntilDestroyed())
      .subscribe((ticks) => this.updatePrices(ticks));
  }

  protected updateSearch(value: string): void {
    this.searchText.set(value);
  }

  protected updateGainersOnly(checked: boolean): void {
    this.gainersOnly.set(checked);
  }

  // The list stays the same. Only the price signal inside each stock changes.
  private updatePrices(ticks: readonly PriceTick[]): void {
    for (const { symbol, price } of ticks) {
      this.stocks()
        .find((stock) => stock.symbol === symbol)
        ?.price.set(price);
    }
  }
}
