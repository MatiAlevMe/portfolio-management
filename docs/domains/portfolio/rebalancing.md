# Portfolio domain — rebalancing contract

> Living document. Every rule here has at least one test. When a formula changes, both change in the
> same commit.

## Inputs

| Input                | Type                                  | Rule                                                     |
| -------------------- | ------------------------------------- | -------------------------------------------------------- |
| Positions            | `Map<symbol, { shares, priceCents }>` | `shares` integer ≥ 0; `priceCents` integer > 0           |
| Allocations          | `Map<symbol, { stock, weightBps }>`   | `weightBps` integer in `[0, 10000]`; sum exactly `10000` |
| `minTradeValueCents` | optional integer                      | Deltas below it are reported as HOLD; default `0`        |

Weights are basis points because `10000` is exactly 100% in an integer. A tolerance has no meaning in
this space: `0.01%` is one basis point, the smallest representable step, so a deviation is a value the
caller wrote on purpose and the module rejects it instead of adjusting it.

An allocation keeps its `Stock`. A target that is not held yet still needs a price to size the
purchase. When the symbol is also held, the position's price wins.

## Formulas

```text
totalValue      = Σ (shares_i × price_i)
targetValue_i   = floor(totalValue × weightBps_i / 10000)
delta_i         = targetValue_i − currentValue_i

sharesToSell_i  = floor(|delta_i| / price_i)              for delta_i < 0
available       = Σ (sharesToSell_i × price_i)

sharesToBuy_j   = min( floor(delta_j / price_j),           for delta_j > 0, largest first
                       floor(available / price_j) )
available      -= sharesToBuy_j × price_j

residual        = available
```

Interpretation:

| Delta | Action                                           |
| ----- | ------------------------------------------------ |
| `> 0` | BUY, if the proceeds of the sales can pay for it |
| `< 0` | SELL `floor(                                     | delta | / price)` shares |
| `0`   | HOLD                                             |

Symbols are the union of positions and allocations. A position with no allocation has
`weightBps = 0`, so its target is `0` and it is sold in full. An allocation with no position starts
from `0` and is bought.

## Why two passes

Flooring each side independently does not keep purchases inside the proceeds. A buy can spend a larger
fraction of its delta than the matching sale raises: with a `$450.00` delta on a `$100.00` stock the
floor is four shares (`$400.00`, 89%), while the same delta on a `$333.33` stock floors to one share
(`$333.33`, 74%). The four shares would be funded by 74% of the cash. Doing that across several symbols
produces a negative residual.

The fix is to raise cash first and then fill purchases in order of largest underweight, capped by the
cash still available. That is explainable in one sentence and keeps the invariant without a
proportional-scaling pass that would be harder to audit.

## Guarantees

1. **Funding.** Purchases never exceed the proceeds of the sales: `residual ≥ 0` by construction.
2. **Flooring.** Neither target values nor quantities round up.
3. **Completeness.** Every symbol in the union appears exactly once, with an action.
4. **Determinism.** Trades are ordered by `|delta|` descending, then by symbol ascending. Purchase
   priority uses the same ordering.
5. **Purity.** No I/O, no clock, no randomness.
6. **Bounded exactness.** Integer math is exact while `totalValue × weightBps` stays inside
   `Number.MAX_SAFE_INTEGER`, which covers portfolios below roughly nine billion dollars.

## Edge cases

| Case                               | Result                                  |
| ---------------------------------- | --------------------------------------- |
| Missing price                      | `MissingPriceError` naming the symbol   |
| Price ≤ 0                          | `InvalidPriceError`                     |
| Negative or fractional shares      | `InvalidSharesError`                    |
| Total value `0`                    | `status: 'empty'`, no trades            |
| Allocations not summing to `10000` | `AllocationSumError` with the real sum  |
| Negative or out-of-range weight    | `InvalidAllocationError`                |
| Duplicate symbol                   | `DuplicateSymbolError`                  |
| Holding without allocation         | SELL the whole position                 |
| Allocation without holding         | BUY from zero                           |
| `                                  | delta                                   | < minTradeValueCents` | HOLD, `reason: 'below-threshold'` |
| Quantity floors to `0`             | HOLD, `reason: 'below-one-share'`       |
| Cash exhausted before a purchase   | HOLD, `reason: 'insufficient-proceeds'` |
| Already at target                  | HOLD, `reason: 'at-target'`             |
| Fractional shares requested        | Rejected: out of scope                  |
| Fees, taxes, cash                  | Out of scope; documented, not modelled  |

## Result shape

```ts
interface Trade {
  symbol: string
  action: 'BUY' | 'SELL' | 'HOLD'
  shares: number // traded quantity, absolute
  sharesHeld: number // position before rebalancing
  pricePerShare: Money
  value: Money // shares × price; zero for HOLD
  currentValue: Money
  targetValue: Money
  delta: Money // target − current, signed
  targetWeightBps: number
  currentWeightBps: number // currentValue × 10000 / totalValue, rounded
  reason:
    'rebalance' | 'at-target' | 'below-threshold' | 'below-one-share' | 'insufficient-proceeds'
}

interface RebalanceResult {
  totalValue: Money
  trades: Trade[]
  residual: Money
  status: 'empty' | 'balanced' | 'actions-required'
}
```

`status` is `balanced` when no action is required, `empty` when the portfolio has no value, and
`actions-required` otherwise.

## Worked example

Portfolio before rebalancing:

| Symbol | Shares held | Price   | Value     | Weight |
| ------ | ----------- | ------- | --------- | ------ |
| META   | 10          | $500.00 | $5,000.00 | 50%    |
| AAPL   | 20          | $250.00 | $5,000.00 | 50%    |

Target: META 40%, AAPL 60%. Total value `$10,000.00`.

| Symbol | Target value | Delta      | Action                    |
| ------ | ------------ | ---------- | ------------------------- |
| META   | $4,000.00    | −$1,000.00 | SELL 2 shares ($1,000.00) |
| AAPL   | $6,000.00    | +$1,000.00 | BUY 4 shares ($1,000.00)  |

Residual: `$0.00`. Status: `actions-required`.
