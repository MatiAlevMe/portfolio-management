# portfolio-management

A small, dependency-free portfolio management module: it holds a set of stock positions and a target
allocation, and it recommends which stocks to buy and which to sell to reach that allocation.

Built as a take-home exercise. The implementation is deliberately narrow: a pure domain library, a
test suite that pins the behaviour, a CLI that prints a rebalance, and a small web page that edits the
same inputs in the browser. It does not connect to a broker and it never places an order.

## What it does

- Models a `Portfolio` as a collection of stock positions plus a collection of target allocations.
- Each `Stock` exposes `currentPrice()`, which receives and remembers the last available price.
- `portfolio.rebalance()` returns the trades that move the portfolio to its target allocation:
  a monetary delta, a whole number of shares, and the resulting weights.
- Validates prices, share counts and allocations instead of guessing.
- Renders the recommendation in a local web page over the same library.

## Quickstart

```bash
npm ci
npm test
npm run demo
```

Requirements: Node 22 (see `.nvmrc`), npm.

For the web page:

```bash
npm run web:dev                 # http://localhost:5173
npm run web:build               # static build in web/dist
npx playwright install chromium # once per machine
npm run test:e2e                # Chromium smoke over the built page
```

## Demo output

`npm run demo` builds a synthetic portfolio that holds 10 META and 20 AAPL against a 40/60 target:

```text
Portfolio rebalance

Total value: $10,000.00

Symbol  Held  Price    Value      Current  Target  Delta       Action
AAPL    20    $250.00  $5,000.00  50.00%   60.00%  +$1,000.00  BUY 4 shares
META    10    $500.00  $5,000.00  50.00%   40.00%  -$1,000.00  SELL 2 shares

Sales: $1,000.00 | Purchases: $1,000.00 | Residual: $0.00
Status: actions-required
```

## Web interface

`npm run web:dev` opens a page seeded with the same 40/60 example as the demo. It shows the holdings,
lets a reviewer edit the last prices and the target weights, and prints the same summary and trade table
as the CLI. The page calls `Portfolio.rebalance()` through the `@portfolio/domain` alias; the only code
of its own is the text-to-domain adapter, which parses prices, shares and percentages before they reach
the domain.

The page runs entirely in the browser: no network, no persistence, no deployment. Publishing it needs a
separate authorization, recorded in [ADR-0007](docs/adr/0007-web-ui-over-the-domain-library.md).

## Design at a glance

| Concept      | Responsibility                                               |
| ------------ | ------------------------------------------------------------ |
| `Money`      | Immutable amount in integer cents of a single currency       |
| `Stock`      | A security and its last known price                          |
| `Position`   | A stock plus the number of shares held                       |
| `Allocation` | A stock and its target weight in basis points                |
| `Portfolio`  | Positions, allocations, totals and current weights           |
| `rebalance`  | Pure function that computes target values, deltas and trades |

Weights are basis points (`4000` = 40.00%) so that allocation arithmetic never touches floating point
rounding. Target values are floored; the uninvested remainder is reported instead of hidden.

The reasoning behind each non-obvious choice lives in [`docs/adr/`](docs/adr/) and in
[`docs/domains/portfolio/rebalancing.md`](docs/domains/portfolio/rebalancing.md). The original
assignment is preserved verbatim in
[`docs/plans/2026-12-29-portfolio-mvp.md`](docs/plans/2026-12-29-portfolio-mvp.md).

## Project layout

```text
src/          domain library and CLI demo
web/          React page over the library, plus its Chromium smoke
tests/        domain and integration tests (Vitest; web tests sit next to the adapter)
docs/         specification, architecture, decisions, guides and work slug
scripts/      conversation-log export helper
```

## Documentation

- [`AGENTS.md`](AGENTS.md): rules and commands for agents working here.
- [`docs/README.md`](docs/README.md): documentation map.
- [`docs/PROJECT_CONTEXT.md`](docs/PROJECT_CONTEXT.md): architecture and stable decisions.
- [`docs/ROADMAP.md`](docs/ROADMAP.md): phases and exit criteria.
- [`LOG.md`](LOG.md): chronological record of the conversations behind the code.
- [`CHANGELOG.md`](CHANGELOG.md): published changes.

## Scope

In scope: allocation validation, portfolio valuation, rebalancing recommendations, edge cases, tests,
the local web page over the same library, and the documentation of the reasoning.

Out of scope: broker integration, live prices, cash balances, fractional shares, transaction fees,
taxes, persistence, multi-currency, any network I/O, and deploying the page.

## License

MIT. See [`LICENSE`](LICENSE).
