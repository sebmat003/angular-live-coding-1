# Stock Watch

Make the stock list interactive with Angular signals.

Edit `src/app/app.ts` and `src/app/app.html`. Task 6 also needs `src/app/stocks.ts`.

## Tasks

### 1. Search

Create a `searchText` signal and a `filtered` `computed()`. Update the signal when the user types, and loop over `filtered()`. Search by symbol or name, ignoring upper and lower case.

✅ `tesla` shows only TSLA.

### 2. Gainers and losers

Add the class `gain` when the change is above 0, and `loss` when it is below 0.

✅ Green for up, red for down. MSFT (0.00%) has no color.

### 3. Gainers only

Add a `gainersOnly` signal for the checkbox and use it in `filtered`.

✅ Checked: AAPL, GOOGL, NFLX and TSLA. With `la` in the search: only TSLA.

### 4. Summary

Replace the two dashes in the template. Use `computed()` to show the number of visible stocks and their average change, with 2 decimals, `%`, and `+` when above 0.

✅ All stocks: `8` and `+0.37%`. No results: `0` and `0.00%`, not `NaN`.

### 5. Empty state

Use `@empty` to show `<li class="empty">No stocks found</li>`.

✅ Searching `zzz` shows the message.

### 6. Live prices

`PriceTicker` in `src/app/price-ticker.ts` is a mock price feed. Its `ticks$` emits a new `{ symbol, price }` for every stock each second. Show these prices live.

- Make `price` in `Stock` a signal, and use it in the template. In `stocks.ts` only the type of `price` changes, not the mock data.
- Update each stock's own `price` signal. Don't build a new stock list on every tick: `filtered`, the count and the average all read the list, so they would recalculate every second, even though only the prices changed.
- Don't edit the service.

Only the price is live. The daily change % is fixed sample data, so the colors, "Gainers only" and the average change don't move.

✅ Prices update every second. A stock keeps its latest price when you filter the list.

## Stretch

- ⭐ Mark favorite stocks with a star button.
- ↕️ Sort the list with a `sortBy` signal.
- 🔁 Make `price` an Observable instead of a signal, and show it with the `async` pipe. Then filter the list: does each stock keep its latest price?

## Check your work

Run `npm test`. All 17 tests pass when you are done.

_Prices and changes are sample data, not real market data._
