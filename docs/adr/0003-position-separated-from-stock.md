# ADR-0003 — Positions separated from stocks

**Status:** accepted
**Date:** 2026-12-29

## Context

The assignment says "Construct a simple Portfolio class that has a collection of Stocks". A stock, in
market terms, is an instrument: a symbol and a price. The number of shares an investor holds belongs to
the investor, not to the instrument. The portfolio also holds "allocated" stocks, which are targets —
the same instrument again, this time with a weight and no quantity. Keeping quantity inside `Stock`
would force the allocation to carry a meaningless share count.

## Decision

Model three concepts: `Stock` (symbol plus last known price), `Position` (a stock plus the shares held)
and `Allocation` (a symbol plus a target weight). `Portfolio` owns positions and allocations, and
exposes `addStock(stock, shares)` so the public API still reads like the assignment.

## Alternatives considered

| Alternative                                 | Why it was not chosen                                                                                                                                              |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Stock` carrying shares and `marketValue()` | Literal reading of the assignment, but the allocation would reuse a type whose quantity has no meaning, and the same instrument could not appear in two portfolios |
| `Map<symbol, shares>` inside `Portfolio`    | Fewer classes, but the price and the quantity end up in different places and the domain has no vocabulary for a position                                           |
| Instrument plus a separate holdings ledger  | Correct, but far more machinery than a one-hour exercise needs                                                                                                     |

## Consequences

- **Easier:** one responsibility per type; the same `Stock` instance can feed a portfolio and its
  allocation; the algorithm works with symbols and quantities without ambiguity.
- **Harder:** one more type to explain, and a reader expecting the literal wording needs the mapping in
  the README.
- **Constrained from now on:** the public API keeps the assignment's vocabulary (`addStock`,
  `allocate`), so the refinement stays an implementation detail.

## Rationale

Separating the instrument from the holding is the smallest modelling change that avoids a type with two
contradictory meanings. The deviation is documented instead of hidden, and the API preserves the
assignment's language.
