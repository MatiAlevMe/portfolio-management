# Portfolio domain — rebalancing contract

> Living document. Every rule here has at least one test. When a formula changes, both change in the
> same commit.

## Inputs

| Input | Type | Rule |
|---|---|---|
| Positions | `Map<symbol, { shares, priceCents }>` | `shares` integer ≥ 0; `priceCents` integer > 0 |
| Allocations | `Map<symbol, weightBps>` | `weightBps` integer in `[0, 10000]`; sum exactly `10000` |
| `minTradeValueCents` | optional integer | Trades below it are reported as HOLD; default `0` |

Weights are basis points because `10000` is exactly 100% in an integer. A tolerance has no meaning in
this space: `0.01%` is one basis point, the smallest representable step, so a deviation is a value the
caller wrote on purpose and the module rejects it instead of adjusting it.

## Formulas

```text
totalValue        = Σ (shares_i × price_i)
targetValue_i     = floor(totalValue × weightBps_i / 10000)
delta_i           = targetValue_i − currentValue_i
sharesToTrade_i   = floor(|delta_i| / price_i)
residual          = Σ(sale proceeds) − Σ(purchase cost)
```

Interpretation:

| Delta | Action |
|---|---|
| `> 0` | BUY `floor(delta / price)` shares |
| `< 0` | SELL `floor(|delta| / price)` shares |
| `0` | HOLD |

Symbols are the union of positions and allocations. A position with no allocation has
`weightBps = 0`, so its target is `0` and it is sold in full. An allocation with no position starts
from `0` and is bought.

## Guarantees

1. **Funding.** `Σ targetValue ≤ totalValue`, therefore `Σ delta ≤ 0` and purchases are always covered
   by sales. `residual ≥ 0` by construction.
2. **Flooring.** Neither target values nor quantities round up, so the module never recommends spending
   money the portfolio does not raise.
3. **Completeness.** Every symbol in the union appears exactly once in the result, with an action.
4. **Determinism.** Trades are ordered by `|delta|` descending, then by symbol ascending.
5. **Purity.** No I/O, no clock, no randomness.

## Edge cases

| Case | Result |
|---|---|
| Missing price | `MissingPriceError` naming the symbol |
| Price ≤ 0 | `InvalidPriceError` |
| Negative or fractional shares | `InvalidSharesError` |
| Total value `0` | `status: 'empty'`, no trades |
| Allocations not summing to `10000` | `AllocationSumError` with the real sum |
| Negative or out-of-range weight | `InvalidAllocationError` |
| Duplicate symbol | `DuplicateSymbolError` |
| Holding without allocation | SELL the whole position |
| Allocation without holding | BUY from zero |
| `|delta| < minTradeValueCents` | HOLD with `reason: 'below-threshold'` |
| Quantity floors to `0` | HOLD with `reason: 'below-one-share'` |
| Already at target | HOLD with `reason: 'at-target'` |
| Fractional shares requested | Rejected: out of scope |
| Fees, taxes, cash | Out of scope; documented, not modelled |

## Result shape

```ts
interface Trade {
  symbol: string
  action: 'BUY' | 'SELL' | 'HOLD'
  shares: number            // absolute quantity
  pricePerShare: Money
  value: Money              // shares × price
  delta: Money              // target − current, signed
  targetWeightBps: number
  currentWeightBps: number  // currentValue × 10000 / totalValue, rounded
  reason: 'rebalance' | 'at-target' | 'below-threshold' | 'below-one-share'
}

interface RebalanceResult {
  totalValue: Money
  trades: Trade[]
  residual: Money
  status: 'empty' | 'balanced' | 'actions-required'
}
```

## Worked example

Portfolio before rebalancing:

| Symbol | Shares | Price | Value | Weight |
|---|---|---|---|---|
| META | 10 | $500.00 | $5,000.00 | 50% |
| AAPL | 20 | $250.00 | $5,000.00 | 50% |

Target: META 40%, AAPL 60%. Total value `$10,000.00`.

| Symbol | Target value | Delta | Action |
|---|---|---|---|
| META | $4,000.00 | −$1,000.00 | SELL 2 shares ($1,000.00) |
| AAPL | $6,000.00 | +$1,000.00 | BUY 4 shares ($1,000.00) |

Residual: `$0.00`. Result status: `actions-required`.
