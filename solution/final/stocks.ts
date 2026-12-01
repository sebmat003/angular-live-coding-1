import { WritableSignal } from '@angular/core';

/** The part of a stock that never changes while the app runs. */
export interface StockInfo {
  readonly symbol: string;
  readonly name: string;
  /** Today's change in percent. Positive = up, negative = down. */
  readonly change: number;
}

export interface Stock extends StockInfo {
  readonly price: WritableSignal<number>;
}

// Real companies, but the prices and changes are sample data, not market data.
export const STOCKS: readonly StockInfo[] = [
  { symbol: 'AAPL', name: 'Apple', change: 2.35 },
  { symbol: 'AMZN', name: 'Amazon', change: -1.2 },
  { symbol: 'GOOGL', name: 'Alphabet (Google)', change: 4.1 },
  { symbol: 'META', name: 'Meta Platforms', change: -3.45 },
  { symbol: 'MSFT', name: 'Microsoft', change: 0 },
  { symbol: 'NFLX', name: 'Netflix', change: 1.05 },
  { symbol: 'NVDA', name: 'NVIDIA', change: -0.65 },
  { symbol: 'TSLA', name: 'Tesla', change: 0.78 },
];

/** Opening price of each stock, by symbol. The price feed starts from these too. */
export const OPENING_PRICES: Readonly<Record<string, number>> = {
  AAPL: 232.4,
  AMZN: 218.15,
  GOOGL: 195.8,
  META: 612.65,
  MSFT: 441.2,
  NFLX: 118.9,
  NVDA: 181.3,
  TSLA: 349.75,
};
