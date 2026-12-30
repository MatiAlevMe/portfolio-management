# Portfolio domain — structure

> Living map. It updates in the same commit as the code.

## Boundaries

| Direction | Contract                                                                         |
| --------- | -------------------------------------------------------------------------------- |
| In        | Positions (symbol, shares, last price) and target weights (symbol, basis points) |
| Out       | Total value, per-symbol delta, whole-share trades, residual cash                 |
| Not here  | Network, clock, persistence, broker, cash, fees, currency conversion             |

## Modules

| Module          | Responsibility                                                                        | Depends on                     |
| --------------- | ------------------------------------------------------------------------------------- | ------------------------------ |
| `money.ts`      | Immutable amount in integer cents; addition, subtraction, integer scaling, formatting | —                              |
| `stock.ts`      | Symbol plus last known price; `currentPrice(price?)` receives and remembers it        | `money`, `errors`              |
| `position.ts`   | A stock and the shares held; `marketValue()`                                          | `stock`, `money`, `errors`     |
| `allocation.ts` | A stock and its target weight in basis points; validation                             | `stock`, `errors`              |
| `portfolio.ts`  | Aggregate: positions, allocations, total value, current weights                       | all of the above               |
| `rebalance.ts`  | Pure function returning the trades that reach the target                              | `portfolio`, `money`, `errors` |
| `errors.ts`     | Typed domain errors                                                                   | —                              |

## Invariants

1. `Money.cents` is an integer; all amounts share the currency `USD`.
2. `Position.shares` is a non-negative integer.
3. `Stock` never holds a negative or zero price.
4. `Allocation.weightBps` is an integer in `[0, 10000]`; allocations sum to exactly `10000`.
5. Symbols are unique within positions and within allocations, and normalized to uppercase.
6. `Portfolio.totalValue()` is the sum of position market values.
7. `rebalance()` is pure: same input, same output, no side effects.

## Errors

| Error                    | Raised when                                                           |
| ------------------------ | --------------------------------------------------------------------- |
| `InvalidSymbolError`     | Symbol is empty or not `A-Z`, digits and dots                         |
| `InvalidPriceError`      | Price is not a positive integer amount of cents                       |
| `MissingPriceError`      | A valuation needs a stock whose price was never set                   |
| `InvalidSharesError`     | Shares are negative or not an integer                                 |
| `DuplicateSymbolError`   | The same symbol is added twice to positions or to allocations         |
| `InvalidAllocationError` | Weight is negative, not an integer, or above `10000`                  |
| `AllocationSumError`     | Allocations do not sum to `10000` basis points                        |
| `EmptyPortfolioError`    | A caller asks for something that requires value and the total is zero |
