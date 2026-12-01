import { Injectable } from '@angular/core';
import { interval, Observable, scan, share } from 'rxjs';
import { OPENING_PRICES } from './stocks';

export interface PriceTick {
  readonly symbol: string;
  readonly price: number;
}

const TICK_MS = 1000;
const MAX_STEP_PERCENT = 0.5;

const FIRST_TICKS: readonly PriceTick[] = Object.entries(OPENING_PRICES).map(([symbol, price]) => ({
  symbol,
  price,
}));

/** A mock live price feed. The prices are random, there is no server behind it. */
@Injectable({ providedIn: 'root' })
export class PriceTicker {
  /** Emits a new price for every stock, once per second. */
  readonly ticks$: Observable<readonly PriceTick[]> = interval(TICK_MS).pipe(
    scan((ticks) => ticks.map(randomMove), FIRST_TICKS),
    // One shared timer, so every subscriber receives the same prices.
    share(),
  );
}

function randomMove({ symbol, price }: PriceTick): PriceTick {
  const stepPercent = (Math.random() * 2 - 1) * MAX_STEP_PERCENT;
  return { symbol, price: Math.round(price * (100 + stepPercent)) / 100 };
}
