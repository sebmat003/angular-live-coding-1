import { DecimalPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { OPENING_PRICES, Stock, STOCKS } from './stocks';

@Component({
  selector: 'app-root',
  imports: [DecimalPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly stocks = signal<readonly Stock[]>(
    STOCKS.map((stock) => ({ ...stock, price: OPENING_PRICES[stock.symbol] })),
  );
}
