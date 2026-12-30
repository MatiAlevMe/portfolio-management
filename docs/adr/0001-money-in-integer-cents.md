# ADR-0001 — Money as integer cents in a single currency

**Status:** accepted
**Date:** 2026-12-29

## Context

The module compares prices, multiplies them by share counts and subtracts amounts to obtain a delta.
Floating point makes `0.1 + 0.2 !== 0.3`, and a rebalancing recommendation that is off by one cent is a
bug a reviewer will find. The assignment uses a single market with prices in dollars, and nothing in
scope introduces exchange rates.

## Decision

Represent every amount as an immutable `Money` value object holding an integer number of cents and a
single currency (`USD`). Arithmetic happens only between amounts of the same currency.

## Alternatives considered

| Alternative              | Why it was not chosen                                                                                        |
| ------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `number` in dollars      | Rounding drift accumulates across totals, deltas and share division; the failure is silent                   |
| `decimal.js` or `big.js` | Correct, but a new dependency and an API surface for a problem integer cents already solves                  |
| `BigInt` everywhere      | Safe, but it complicates formatting, comparison and JSON output, and cents fit comfortably in a safe integer |

## Consequences

- **Easier:** exact addition, subtraction and comparison; trivial formatting; tests assert integers.
- **Harder:** parsing user input requires an explicit conversion step and a validation error for
  non-integer cents.
- **Constrained from now on:** multi-currency support would need a currency-aware conversion layer; the
  single-currency assumption is explicit and can be lifted later.

## Rationale

The smallest representation that cannot drift is integer cents. A value object keeps the invariant
(integer, same currency) in one place instead of scattering `Math.round` calls through the algorithm.
