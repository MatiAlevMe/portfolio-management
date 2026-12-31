# AGENTS.md — portfolio-management

Rules for agents working in this repository. **This is the only instruction file.** If you find another
one (IDE rules, loose notes), it is obsolete: this file wins.

This is an evergreen document with only the repository's delta: rules, contracts and conventions. It
holds no state, progress dates or hashes: history is in `CHANGELOG.md` and closed work in
`docs/archive/`.

## 0. What this repository is

`portfolio-management` is a portfolio management module for a personal investments and trading app: it
holds stock positions and a target allocation, and it recommends the purchases and sales that align
them. It is published as a take-home exercise.

Stack: TypeScript (strict), Node 22, ESM, Vitest, oxlint and Prettier. The domain library has zero
runtime dependencies; the browser application under `web/` adds React, Vite and Tailwind and is bundled
separately. Do not invent architecture, data, metrics or results: if context is missing, stop and ask.

## 1. The assignment

Reproduced verbatim from the evaluator. It is the primary source of functional requirements and must
not be rewritten, translated or corrected. The same text is preserved in
`docs/plans/2026-12-29-portfolio-mvp.md`.

```text
You’re building a portfolio management module, part of a personal investments and trading app
Construct a simple Portfolio class that has a collection of Stocks. Assume each Stock has a “Current Price” method that receives the last available price. Also, the Portfolio class has a collection of “allocated” Stocks that represents the distribution of the Stocks the Portfolio is aiming (i.e. 40% META, 60% APPL)
Provide a portfolio rebalance method to know which Stocks should be sold and which ones should be bought to have a balanced Portfolio based on the portfolio’s allocation.
Add documentation/comments to understand your thinking process and solution
Important: If you use LLMs that’s ok, but you must share the conversations.
```

Requirements derived from it, and where each one is satisfied:

| #   | Requirement                                                  | Implementation                         |
| --- | ------------------------------------------------------------ | -------------------------------------- |
| 1   | Portfolio holds a collection of stocks                       | `Portfolio` + `Position`               |
| 2   | Each stock exposes `currentPrice()` receiving the last price | `Stock.currentPrice(price?)`           |
| 3   | Portfolio holds a target allocation                          | `Portfolio.allocate()` + `Allocation`  |
| 4   | Rebalance tells what to sell and what to buy                 | `rebalance()` in `src/rebalance.ts`    |
| 5   | Documentation of the thinking process                        | `docs/adr/`, `docs/domains/`, `LOG.md` |
| 6   | Shared LLM conversations                                     | `LOG.md` + `docs/logs/`                |

The assignment text writes `APPL`; the real ticker is `AAPL`. The verbatim quote keeps `APPL`; code,
tests and examples use `AAPL`.

## 2. Non-negotiable rules

- **Files ≤ 1000 lines:** if a file grows past it, justify and split it by responsibility.
- **Public repository:** everything committed is public forever; use synthetic examples only.
- **No secrets:** no `.env`, credentials, tokens, keys or personal paths.

## 3. Commands

| Component     | Command                 |
| ------------- | ----------------------- |
| Install       | `npm ci`                |
| Typecheck     | `npm run typecheck`     |
| Typecheck web | `npm run typecheck:web` |
| Lint          | `npm run lint`          |
| Format        | `npm run format:check`  |
| Test          | `npm test`              |
| Build         | `npm run build`         |
| Web dev       | `npm run web:dev`       |
| Web build     | `npm run web:build`     |
| E2E           | `npm run test:e2e`      |
| Demo          | `npm run demo`          |

Gates:

- **Fast gate (every unit):** `npm run lint && npm run typecheck && npm run typecheck:web && npm test`.
- **Full gate (before `main`):** the fast gate plus
  `npm run format:check && npm run build && npm run test:e2e`.
- There is no coverage threshold: tests pin behaviour, not a number. The browser smoke runs Chromium
  only and needs `npx playwright install chromium` once per machine; it boots the production build, so
  it verifies the bundle too.

## 4. Architecture and conventions

```text
src/
├── errors.ts       typed domain errors
├── money.ts        Money value object (integer cents, single currency)
├── stock.ts        Stock: symbol + last known price
├── position.ts     Position: Stock + shares
├── allocation.ts   Allocation: symbol + weight in basis points
├── portfolio.ts    Portfolio aggregate: positions, allocations, totals
├── rebalance.ts    pure rebalancing function and its result types
├── index.ts        public entry point
└── cli/demo.ts     executable demonstration

web/
├── index.html      browser entry
├── vite.config.ts  React, Tailwind and the domain alias
├── src/            components, adapter and entry point
└── e2e/            Playwright smoke
```

1. The domain is pure: no network, no clock, no randomness, no file system.
2. `Money` is the only representation of amounts. Never use `number` for money outside it.
3. Weights are integer basis points summing to `10000`. Never use floating-point percentages.
4. Share counts are integers. Fractional shares are out of scope and must be rejected.
5. Domain errors are typed classes from `errors.ts`; never `throw new Error(string)` for a rule.
6. `rebalance` is a pure function. `Portfolio` is a thin aggregate over it, not a second algorithm.
7. Public API is exported from `src/index.ts`. Adding an export is a contract change: document it.
8. The web app imports the domain only through `@portfolio/domain` (ADR-0007). `src/` never imports
   from `web/`, and the adapter parses input without reimplementing any computation.

## 5. Coding standards

- TypeScript `strict`, plus `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`.
- ESM with explicit `.js` extensions on relative imports (NodeNext resolution). The web app uses
  bundler resolution and extension-less imports; both configurations are checked by the gate.
- `const` by default; `readonly` for fields that should not be reassigned. Names and comments are
  English; formatting is Prettier's decision.
- No dependency is added without a stated reason and an ADR when it affects the architecture.

## 6. Testing requirements

- Every rule in `docs/domains/portfolio/rebalancing.md` has at least one test, and every validation
  error has a test that asserts the error type, not only the message.
- Rounding, flooring and residual cash have explicit tests. The text-to-domain adapter has unit tests
  for its parsing and rejection cases.
- The browser smoke covers one critical flow: the page shows the CLI numbers and recomputes them.
- A new behaviour without a test is an incomplete change. Test names state the behaviour
  (`sells the excess when a position exceeds its target`) and use synthetic data only.

## 7. Documentation expectations

- `README.md`, `docs/PROJECT_CONTEXT.md` and `docs/ROADMAP.md` are evergreen; `docs/plans/` and
  `docs/adr/` are stable and are not rewritten without authorization; `docs/domains/` and
  `docs/guides/` are living; `docs/work/<slug>/` is state; `LOG.md` and `CHANGELOG.md` are historical.
- Evergreen documents never carry state. Concrete paths of `docs/work/<slug>/` and `docs/archive/` live
  only in `docs/README.md`. One session works on one primary slug; a different slug or repository is a
  declared dependency.
- Documentation language is English, including code comments and committed documents. Commit messages
  are written in Spanish, as the rest of the organization's history; conversation with the user may
  happen in either language, and the logged record stays in English.

## 8. Reasoning and comments

The assignment asks to "add documentation/comments to understand your thinking process and solution".
Interpret it as documenting engineering rationale, not narrating the code:

- Explain why a solution was chosen, which alternatives were considered and what it trades off.
- Record business rules, assumptions and non-obvious behaviour.
- Explain invariants, formulas and edge cases where the code cannot speak for itself.
- Do not restate what the code already says. `// increment i` is noise.
- Do not expose or reconstruct private chain-of-thought; write concise, useful justifications.

The durable version belongs in `docs/adr/` and `docs/domains/`; inline comments are for the local,
non-obvious detail.

## 9. Architectural decisions

Significant decisions get an ADR in `docs/adr/` using `docs/templates/ADR.md`: context (what forces the
decision), decision (one sentence), alternatives (what else was considered and why it lost),
consequences (what becomes easier or harder, what is now constrained) and rationale (why this trade-off
here). An ADR is never rewritten to match a later change: supersede it with a new ADR that references
the old one, and keep the index in `docs/adr/README.md`.

`docs/adr/` is the single exception to the rule that nothing new lives at the root of `docs/`. The
exception is deliberate: reviewers expect ADRs in a predictable place.

## 10. Modifying existing behaviour

1. Read `docs/PROJECT_CONTEXT.md`, the relevant ADR and the domain contract before changing code.
2. If the change contradicts an ADR, write a new ADR first; do not silently diverge.
3. Update tests in the same commit as the behaviour.
4. Update `docs/domains/portfolio/rebalancing.md` when a formula, invariant or edge case changes.
5. Update `CHANGELOG.md` when the change is published or ready to publish.
6. Never change a public API without stating the break in the commit message.

## 11. LOG.md

`LOG.md` preserves the meaningful history of the conversations that produced this repository. It is a
requirement of the assignment, not an optional nicety.

- Chronological order, one entry per meaningful exchange, identifying `User` or `Assistant`; keep the
  original intent and refine the wording instead of pasting raw messages.
- Preserve questions and their answers. Never fabricate a user answer or turn an unanswered question
  into an assumed decision. Separate confirmed decisions from suggestions and open items.
- No tool traces, telemetry, private reasoning, credentials or secrets. Update it at the end of each
  session, before the handoff is closed.
- The full transcript, when included, lives in `docs/logs/`, is generated with
  `opencode session export <id>` (no `--sanitize`: it redacts every message), converted by
  `scripts/export-log.mjs` and reviewed by a human before commit.
- An agent cannot observe future messages: `LOG.md` declares the last session it covers and never
  claims to be complete beyond it.

## 12. Approved decisions

Decisions approved by the user are recorded in `docs/plans/`, `docs/adr/` or the slug handoff, with
their date and source. Do not reopen a closed decision without new evidence and an explicit request.

## 13. Git

- `main` is the permanent branch and the only published one. Work happens on `docs/<slug>`,
  `feat/<slug>`, `fix/<slug>` or `chore/<slug>`, ASCII.
- **Bootstrap exception:** a repository that does not exist yet cannot have a worktree. The foundation
  commit (template adaptation, docs skeleton) is made on `main` in the primary tree, once, and the
  exception is recorded in `HANDOFF.md`. Everything after it uses a worktree.
- Local identity: `MatiAlevMe` with the GitHub noreply. Never change the global Git config.

## 14. Privacy and data

- This repository is public. Everything committed is readable and retained in history; examples,
  fixtures and demo data are synthetic.
- No credentials, tokens, keys, `.env` files or personal paths. The conversation log is curated: private
  context from other repositories is removed before commit.
- Run the secret scan before publishing, with `gitleaks` installed locally:

```bash
gitleaks dir . --redact --no-banner
gitleaks git . --log-opts=--all --redact --no-banner
```

## 15. Minimal index

| Document                                                                         | For                               |
| -------------------------------------------------------------------------------- | --------------------------------- |
| [`README.md`](README.md)                                                         | Human entry point and commands    |
| [`docs/PROJECT_CONTEXT.md`](docs/PROJECT_CONTEXT.md)                             | Architecture and stable decisions |
| [`docs/ROADMAP.md`](docs/ROADMAP.md)                                             | Phases                            |
| [`docs/domains/portfolio/rebalancing.md`](docs/domains/portfolio/rebalancing.md) | Algorithm contract                |
| [`docs/adr/`](docs/adr/)                                                         | Decisions and alternatives        |
| [`docs/README.md`](docs/README.md)                                               | Documentation map                 |
| [`LOG.md`](LOG.md)                                                               | Conversation history              |
| [`CHANGELOG.md`](CHANGELOG.md)                                                   | What changed                      |

This file records no state. Do not add progress dates, hashes or pending items.
