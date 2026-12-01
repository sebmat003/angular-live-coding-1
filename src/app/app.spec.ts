// Self-check for the exercise. Students do not need to edit this file.
// The tests only look at what is on screen, so any correct solution passes.
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';
import { App } from './app';
import { PriceTick, PriceTicker } from './price-ticker';

describe('Stock Watch', () => {
  let fixture: ComponentFixture<App>;
  let page: HTMLElement;
  let ticks$: Subject<readonly PriceTick[]>;

  beforeEach(async () => {
    ticks$ = new Subject();
    TestBed.overrideProvider(PriceTicker, { useValue: { ticks$ } });
    fixture = TestBed.createComponent(App);
    page = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  const symbols = () =>
    Array.from(page.querySelectorAll('.stock strong'), (el) => el.textContent?.trim());

  const text = (selector: string) => page.querySelector(selector)?.textContent?.trim();

  const row = (symbol: string) =>
    Array.from(page.querySelectorAll('.stock')).find(
      (item) => item.querySelector('strong')?.textContent?.trim() === symbol,
    );

  const changeClasses = (symbol: string) => row(symbol)?.querySelector('.change')?.classList;

  const price = (symbol: string) => row(symbol)?.querySelector('.price')?.textContent?.trim();

  async function tick(symbol: string, newPrice: number): Promise<void> {
    ticks$.next([{ symbol, price: newPrice }]);
    await fixture.whenStable();
  }

  async function search(value: string): Promise<void> {
    const input = page.querySelector('input[type="search"]') as HTMLInputElement;
    input.value = value;
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  }

  async function toggleGainersOnly(): Promise<void> {
    (page.querySelector('input[type="checkbox"]') as HTMLInputElement).click();
    await fixture.whenStable();
  }

  it('Start: shows all 8 stocks', () => {
    expect(symbols()).toHaveLength(8);
  });

  describe('Task 1: search', () => {
    it('finds a stock by name, ignoring case', async () => {
      await search('TESLA');

      expect(symbols()).toEqual(['TSLA']);
    });

    it('finds a stock by symbol', async () => {
      await search('nvda');

      expect(symbols()).toEqual(['NVDA']);
    });

    it('shows all stocks again when the search is cleared', async () => {
      await search('nvda');
      expect(symbols()).toEqual(['NVDA']);

      await search('');

      expect(symbols()).toHaveLength(8);
    });
  });

  describe('Task 2: gainers and losers', () => {
    it('marks a rising stock with "gain" only', () => {
      expect(changeClasses('AAPL')).toContain('gain');
      expect(changeClasses('AAPL')).not.toContain('loss');
    });

    it('marks a falling stock with "loss" only', () => {
      expect(changeClasses('META')).toContain('loss');
      expect(changeClasses('META')).not.toContain('gain');
    });

    it('colors rising stocks but not an unchanged one', () => {
      expect(changeClasses('TSLA')).toContain('gain');
      expect(changeClasses('MSFT')).not.toContain('gain');
      expect(changeClasses('MSFT')).not.toContain('loss');
    });
  });

  describe('Task 3: gainers only', () => {
    it('shows only rising stocks when checked', async () => {
      await toggleGainersOnly();

      expect(symbols()).toEqual(['AAPL', 'GOOGL', 'NFLX', 'TSLA']);
    });

    it('works together with the search', async () => {
      await search('la');
      await toggleGainersOnly();

      expect(symbols()).toEqual(['TSLA']);
    });

    it('shows all stocks again when unchecked', async () => {
      await toggleGainersOnly();
      expect(symbols()).toHaveLength(4);

      await toggleGainersOnly();

      expect(symbols()).toHaveLength(8);
    });
  });

  describe('Task 4: summary', () => {
    it('shows the count and average of all stocks', () => {
      expect(text('[data-testid="count"]')).toBe('8');
      expect(text('[data-testid="average"]')).toBe('+0.37%');
    });

    it('follows the filtered list', async () => {
      await search('amazon');

      expect(text('[data-testid="count"]')).toBe('1');
      expect(text('[data-testid="average"]')).toBe('-1.20%');
    });

    it('shows 0.00% instead of NaN when nothing matches', async () => {
      await search('zzz');

      expect(text('[data-testid="count"]')).toBe('0');
      expect(text('[data-testid="average"]')).toBe('0.00%');
    });
  });

  describe('Task 5: empty state', () => {
    it('shows a message when nothing matches', async () => {
      await search('zzz');

      expect(symbols()).toEqual([]);
      expect(text('.empty')).toBe('No stocks found');
    });

    it('hides the message again when there are results', async () => {
      await search('zzz');
      expect(text('.empty')).toBe('No stocks found');

      await search('');

      expect(page.querySelector('.empty')).toBeNull();
    });
  });

  describe('Task 6: live prices', () => {
    it('shows each new price from the feed', async () => {
      await tick('AAPL', 250.5);
      expect(price('AAPL')).toBe('250.50');

      await tick('AAPL', 251.75);

      expect(price('AAPL')).toBe('251.75');
    });

    it('keeps the new price after the list is filtered', async () => {
      await tick('NVDA', 199.9);

      await search('tesla');
      await search('');

      expect(price('NVDA')).toBe('199.90');
    });
  });
});
