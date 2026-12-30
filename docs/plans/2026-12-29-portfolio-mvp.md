# Portfolio management MVP — approved specification

**Date:** 2026-12-29 · **Status:** approved · **Scope:** `MatiAlevMe/portfolio-management`

This specification preserves the evaluator's assignment verbatim and records the business rules that
the repository implements. It is stable: changes require authorization.

## 1. Original assignment (verbatim)

The text below is reproduced exactly as received. Do not rewrite, translate or correct it.

```text
Antes de aplicar a la postulación, debes realizar la siguiente tarea, luego al postular tendrás que adjuntar el link de repositorio de github con la respuesta:

    You’re building a portfolio management module, part of a personal investments and trading app
    Construct a simple Portfolio class that has a collection of Stocks. Assume each Stock has a “Current Price” method that receives the last available price. Also, the Portfolio class has a collection of “allocated” Stocks that represents the distribution of the Stocks the Portfolio is aiming (i.e. 40% META, 60% APPL)
    Provide a portfolio rebalance method to know which Stocks should be sold and which ones should be bought to have a balanced Portfolio based on the portfolio’s allocation.
    Add documentation/comments to understand your thinking process and solution
    Important: If you use LLMs that’s ok, but you must share the conversations.

La tarea debería tomarte alrededor de 1 hora. El código además de resolver el problema, será un reflejo de qué tanto orgullo te causa tu solución.
```

> The assignment writes `APPL`. The real ticker is `AAPL`. The quote above keeps `APPL`; code, tests
> and examples use `AAPL`.

## 2. Functional requirements

| ID   | Requirement                                                                         | Source             |
| ---- | ----------------------------------------------------------------------------------- | ------------------ |
| FR-1 | `Portfolio` holds a collection of stocks and their quantities                       | Assignment, item 2 |
| FR-2 | Each `Stock` exposes `currentPrice()`, which receives and remembers the last price  | Assignment, item 2 |
| FR-3 | `Portfolio` holds a collection of target allocations (symbol → weight)              | Assignment, item 2 |
| FR-4 | `portfolio.rebalance()` returns which stocks to sell and which to buy               | Assignment, item 3 |
| FR-5 | The result reports the monetary delta, the share quantity and the resulting weights | Derived            |
| FR-6 | The module never executes an order or talks to a broker                             | Derived            |
| FR-7 | Holdings, prices and allocations are validated with typed errors                    | Derived            |
| FR-8 | `npm run demo` prints a reproducible 40/60 rebalance                                | Derived            |

## 3. Business rules

| Rule                   | Decision                                                |
| ---------------------- | ------------------------------------------------------- |
| Money                  | Integer cents of a single currency (USD)                |
| Weights                | Integer basis points; 100% is `10000`                   |
| Allocation sum         | Must equal `10000` basis points                         |
| Allocation members     | Unique symbols, weight ≥ 0                              |
| Holding without target | Target 0%, sold in full                                 |
| Target without holding | Bought from zero                                        |
| Quantities             | Whole shares only; fractional quantities are rejected   |
| Rounding               | Target values floored; the residual is reported         |
| Funding                | Purchases are funded by sales; residual ≥ 0             |
| Empty portfolio        | No trades; the result states the portfolio has no value |
| Fees, taxes, cash      | Out of scope                                            |
| Execution              | Recommendations only                                    |

## 4. Acceptance criteria

- [ ] Given META 40% / AAPL 60% with known prices, the result buys and sells what is needed.
- [ ] The sum of target values never exceeds the total portfolio value.
- [ ] Purchases are fully funded by sales (`residual ≥ 0`).
- [ ] A portfolio already at target returns only HOLD.
- [ ] A holding outside the allocation is sold in full.
- [ ] An allocation without a holding is bought from zero.
- [ ] Invalid input fails with the specific typed error, never with `NaN`.
- [ ] Two runs over the same input produce identical output.
- [ ] `npm run demo` prints the example without network access.

## 5. Non-functional requirements

- TypeScript strict, Node 22, ESM, zero runtime dependencies.
- Pure, deterministic domain: no network, clock or randomness.
- Public repository with synthetic data only.
- Documentation in English, with the reasoning behind each non-obvious decision.

## 6. Open decisions

- Publish the future web UI, or keep it local.
- Add a second demo scenario with three symbols and a forced sale.
- Publish the package to npm; today `private: true` prevents it.
