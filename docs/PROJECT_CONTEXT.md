# portfolio-management — context

> Entry document. State and the next action live in the active slug's handoff, located through
> [`README.md`](README.md).

## What it is

`portfolio-management` is a portfolio management module for a personal investments and trading app. It
holds a set of stock positions and a target allocation, and it recommends the purchases and sales that
align the two.

## Stack and architecture

- Stack: TypeScript (strict), Node 22, ESM, Vitest, oxlint, Prettier. The domain library has zero
  runtime dependencies; the browser application under `web/` uses React, Vite and Tailwind.
- Input: positions (symbol, shares, last price) and target weights (symbol, basis points).
- Output: a rebalance result with a monetary delta, a whole number of shares, and the resulting
  weights.
- Components: `Money`, `Stock`, `Position`, `Allocation`, `Portfolio`, `rebalance`, web adapter and
  components.
- Boundaries: no broker, no live prices, no persistence, no network, no clock. The web app runs
  entirely in the browser and is not deployed.

```text
Portfolio ──positions──> Position ──holds──> Stock ──price──> Money
    │
    └──allocations──> Allocation (stock, weightBps)
    │
    └──rebalance()──> RebalanceResult ──trades──> Trade (BUY/SELL/HOLD)

web/ ──@portfolio/domain alias──> src/index.ts
```

## Domain

| Module       | Responsibility                                       |
| ------------ | ---------------------------------------------------- |
| `Stock`      | A security and its last known price                  |
| `Position`   | A stock and the shares held                          |
| `Allocation` | A target weight for a stock                          |
| `Portfolio`  | Aggregate over positions and allocations             |
| `rebalance`  | Pure computation of target values, deltas and trades |
| `web/`       | Browser UI: text adapter and presentation only       |

## Current decisions

1. **Source of truth.** Versioned code and documents are the source; chat is not state.
2. **Money in integer cents.** Never floating point for amounts.
3. **Weights in basis points.** `10000` basis points is 100%; allocation arithmetic stays integral.
4. **Whole shares.** Decimal quantities are rejected; flooring and residual cash are explicit.
5. **Strict validation.** Invalid prices, share counts or allocations fail with typed errors.
6. **No cash, no fees, no broker.** The module recommends; it never executes.
7. **Positions are separate from stocks.** See ADR-0003 for the interpretation of the assignment.
8. **One package, UI over the source.** The page imports the domain through an alias and adds no
   computation of its own; it is local until deployment gets its own authorization. See ADR-0007.

## Workflow

1. Plan.
2. Implement one verifiable unit.
3. Verify and record the real result.
4. Rewrite the handoff.

## Where state lives

| What                                | Where                          |
| ----------------------------------- | ------------------------------ |
| State, verification and next action | the active slug's `HANDOFF.md` |
| Findings and decisions of the slug  | the active slug's `PLAN.md`    |
| What was done                       | `CHANGELOG.md`                 |
| Phases and order of work            | `ROADMAP.md`                   |
| Conversations behind the code       | `LOG.md` and `docs/logs/`      |
| Closed work                         | `docs/archive/`                |

## Criteria for a reliable iteration

- Changes are verifiable and documented.
- No sensitive data was touched without authorization.
- Relative links resolve and Markdown tables are consistent.
- The handoff separates verified from assumed.
- The next action is single and resumable in a new session.

This document describes what is stable. It carries no state, progress dates or pending items.
