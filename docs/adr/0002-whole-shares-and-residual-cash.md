# ADR-0002 — Whole shares with an explicit residual

**Status:** accepted
**Date:** 2026-12-29

## Context

Rebalancing produces a monetary delta per symbol. Converting that delta into a number of shares
requires division by the price, and the result is almost never an integer. The module could support
fractional shares, round to the nearest share, or floor and report the remainder. The assignment speaks
of buying and selling stocks, not fractions of them, and real brokerage accounts for this exercise
trade whole shares.

## Decision

Quantities are whole shares obtained with `floor`. The difference between the money raised by sales and
the money spent on purchases is reported as residual cash, per symbol and in total. Nothing is rounded
silently.

## Alternatives considered

| Alternative                            | Why it was not chosen                                                                                                             |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Fractional shares                      | Easier to balance exactly, but introduces a precision policy, a new configuration surface and cases the assignment never asks for |
| Round to nearest share                 | Can over-buy with money that sales do not provide, breaking the funding invariant                                                 |
| Ceil on sales                          | Oversells the position, which is worse than leaving a remainder                                                                   |
| Whole shares by default plus an option | Flexible, but a second code path and a second set of tests for no requirement                                                     |

## Consequences

- **Easier:** purchases can never exceed the proceeds of sales, by construction; the output is
  explainable line by line.
- **Harder:** the result rarely matches the target exactly; the caller must read the residual.
- **Constrained from now on:** exact allocation requires the extension in Phase 4, not a silent change
  here.

## Rationale

Flooring plus an explicit residual is the only simple rule that keeps the invariant "you cannot spend
money you did not raise". Reporting the remainder turns an approximation into information.
