# ADR-0004 — Strict, symbol-keyed allocations

**Status:** accepted
**Date:** 2026-12-29

## Context

A target allocation can be invalid in several ways: weights that do not sum to 100%, negative weights,
duplicate symbols, or symbols that are not valid tickers. A portfolio can also hold a stock the
allocation never mentions, or target a stock it does not hold yet. Each case needs a decided behaviour,
because the alternative — normalising quietly — produces a recommendation the user cannot explain.

## Decision

Allocations are keyed by symbol, use integer basis points, and must sum to exactly `10000`. Duplicates,
negatives and empty symbols are rejected with typed errors. A holding absent from the allocation has a
target of 0% and is sold in full; a symbol absent from the holdings is bought from zero.

## Alternatives considered

| Alternative                                          | Why it was not chosen                                                                                                |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Normalise weights that do not sum to 100%            | Hides a data error and makes two different inputs produce the same output                                            |
| Accept a tolerance such as ±1%                       | Reasonable for a live system, but it turns a validation rule into a silent adjustment with no requirement behind it  |
| Reject holdings that the allocation does not mention | Forces the caller to clean data instead of explaining it; selling to 0% is the honest reading of "target allocation" |
| Keep `Stock` objects inside the allocation           | Couples the target to a price and a quantity it does not own                                                         |

## Consequences

- **Easier:** the algorithm receives a complete, well-formed map; the union of holdings and targets is
  well defined; every symbol has one target.
- **Harder:** callers must supply weights that sum exactly; the error must be actionable.
- **Constrained from now on:** tolerance and normalisation, if ever needed, are a new ADR.

## Rationale

Strict validation plus an explicit 0% target removes every implicit assumption from the algorithm. When
the input is wrong, the module says so; when it is right, the output is fully determined.
