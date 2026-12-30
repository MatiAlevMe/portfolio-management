# PLAN — portfolio-management

> Maximum ~300 lines. If it does not fit, the work is two slugs.

**Slug:** `portfolio-management` · **Updated:** 2026-12-30
**Target repo:** `MatiAlevMe/portfolio-management` · **Branch/base:** `feat/web-ui` → `main`

## Goal

Deliver a public, self-contained portfolio management module that computes the purchases and sales
needed to align a set of stock positions with a target allocation, with the reasoning documented well
enough for a reviewer to follow it.

## Scope

**Inside:**

- TypeScript domain library: `Money`, `Stock`, `Position`, `Allocation`, `Portfolio`, `rebalance`.
- Strict validation with typed errors.
- Whole-share trades with an explicit residual.
- Vitest suite over the algorithm, the validations and the edge cases.
- CLI demo that prints the 40/60 example.
- Web UI (React, Vite, Tailwind) over the same library, as the post-submission extension.
- Chromium smoke test for the critical flow through the UI.
- README, `AGENTS.md`, specification with the verbatim assignment, ADRs, domain contract, guides.
- `LOG.md` plus a curated conversation transcript.
- CI workflow running the fast gate.

**Outside:**

- Broker integration, real orders, live market data.
- Cash balances, fractional shares, fees, taxes, multi-currency.
- Persistence, backend, accounts.
- Deployment, hosting and analytics of the web UI; it stays local until a separate authorization.
- Charts, routing, server-side rendering and any state library.

## Context to read

- Rules: `AGENTS.md`
- Context: `docs/PROJECT_CONTEXT.md`
- Roadmap: `docs/ROADMAP.md`
- Docs map: `docs/README.md`
- Approved spec: `docs/plans/2026-12-29-portfolio-mvp.md`

## Technical context

| Fact                                                                                                              | Evidence                                 |
| ----------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| The repository was created from `MatiAlevMe/work-slug-template` at `4db0b6e`                                      | `gh repo view`, template history         |
| The template carries no code, no CI and no dependencies                                                           | Template tree                            |
| Node 22.23.2 and npm 10.9.8 are available locally                                                                 | `node -v`, `npm -v`                      |
| OpenCode v2.7.0 can export a session with `--sanitize`                                                            | `opencode session export --help`         |
| The worktree rule exists in both the global rules and the template, but defines no bootstrap for a new repository | `AGENTS.md` §14, template `AGENTS.md` §5 |

## Closed decisions

| #   | Decision               | Result                                                    |
| --- | ---------------------- | --------------------------------------------------------- |
| D1  | Purpose and visibility | Public repository, portfolio piece                        |
| D2  | Stack                  | TypeScript, Node 22, Vitest                               |
| D3  | Slug ownership         | Repository-owned; the hub does not index it               |
| D4  | Hub footprint          | One entry in the hub's job-search slug, when applying     |
| D5  | Bootstrap              | Foundation commit on `main`, then a worktree              |
| D6  | Quantities             | Whole shares, residual reported                           |
| D7  | Cash                   | No cash; allocations sum to 100%                          |
| D8  | Conversations          | `LOG.md` plus curated transcripts in `docs/logs/`         |
| D9  | Language               | English for all repository documentation                  |
| D10 | Money                  | Integer cents, single currency                            |
| D11 | Allocations            | Strict; a holding without a target is sold to 0%          |
| D12 | Delivery               | MVP first, UI after submission                            |
| D13 | CI/CD                  | Basic CI; no deployment                                   |
| D14 | Gates                  | Fast per unit, full before `main`; no coverage threshold  |
| D15 | Phases                 | One slug with phases                                      |
| D16 | Deadline               | None; publish when the gate is green                      |
| D17 | UI consumption         | Source alias `@portfolio/domain` → `src/index.ts`         |
| D18 | UI delivery            | Local only; deployment is a separate, authorized gate     |
| D19 | Browser smoke          | Chromium only, one critical flow, in the full gate and CI |

## Open decisions

- Publish the UI from the extension phase on GitHub Pages, or keep it local.
- Add a second demo scenario (three symbols, forced sale) after the MVP.
- Publish the package to npm (today `private: true` prevents accidental publishing).

## Phase status

Progress and the next action live in `HANDOFF.md`.

## Tasks

### T1 · Foundation (on `main`, primary tree)

- **What:** adapt the template to the repository and commit the documentation skeleton.
- **How:** replace placeholders, translate templates, delete unused modules, set the local identity.
- **Acceptance:** no placeholders remain, links resolve, `AGENTS.md` is the only instruction file.
- **Verification:** `git status`, link check, line limits.

### T2 · Tooling

- **What:** `package.json`, `tsconfig`, Vitest, oxlint, Prettier, `.nvmrc`.
- **How:** `npm install -D` with resolved versions; scripts `lint`, `typecheck`, `test`, `build`, `demo`.
- **Acceptance:** `npm ci` installs and the fast gate runs.
- **Verification:** the fast gate output is pasted in the handoff.

### T3 · Domain

- **What:** `Money`, `Stock`, `Position`, `Allocation`, `Portfolio`, errors, `index.ts`.
- **How:** pure modules with invariants enforced in constructors.
- **Acceptance:** invalid input fails with the typed error; totals and weights are correct.
- **Verification:** unit tests for each module.

### T4 · Rebalancing

- **What:** `rebalance()` with target values, deltas, whole-share trades and residual.
- **How:** basis-point weights, floored targets, sales first, then purchases filled by largest
  underweight until the proceeds are exhausted, deterministic ordering.
- **Acceptance:** every criterion in the spec is satisfied and the residual is never negative.
- **Verification:** `rebalance.test.ts` plus the integration scenario.

### T5 · Demo CLI

- **What:** `npm run demo` prints the 40/60 example.
- **How:** build the portfolio, call `rebalance`, print an aligned table and the residual.
- **Acceptance:** output is deterministic and matches the README.
- **Verification:** run it and paste the output in the handoff and README.

### T6 · Documentation

- **What:** spec with the verbatim assignment, six ADRs, domain contract, guides, `LOG.md`, transcript.
- **How:** write from the real decisions, not from memory of the chat.
- **Acceptance:** no document claims more than was verified; the transcript is curated.
- **Verification:** link check, line limits, read-only review.

### T7 · CI

- **What:** GitHub Actions workflow running the fast gate on push and pull request.
- **How:** Node 22, `npm ci`, lint, typecheck, test.
- **Acceptance:** the workflow runs on the branch and on `main`.
- **Verification:** `workflow_dispatch` or the first push; the run URL goes in the handoff.

### T8 · Web UI (extension, after submission)

Opened after the application was submitted, in its own worktree on `feat/web-ui`. The interface consumes
the domain through the alias decided in ADR-0007 and never reimplements the algorithm.

#### T8.1 · Resolution spike

- **What:** confirm that Vite resolves the library's NodeNext specifiers (`./money.js`) to their `.ts`
  sources through the `@portfolio/domain` alias.
- **How:** minimal alias plus a component that imports `Portfolio` and prints a total.
- **Acceptance:** dev server and build both resolve the import with no shim or copied file.
- **Verification:** paste the dev-server and build output in the handoff. If it fails, stop and propose
  the `dist/` fallback, which needs a new ADR superseding ADR-0007.

#### T8.2 · Scaffold and toolchain

- **What:** `web/` application with React, Vite and Tailwind, and the scripts and TypeScript
  configuration it needs.
- **How:** `web/index.html`, `web/vite.config.ts` (React plugin, Tailwind plugin, alias, `root`),
  `web/tsconfig.app.json` (DOM libs, `jsx: react-jsx`, `moduleResolution: bundler`, alias path) and
  `web/tsconfig.node.json` (Vite config and smoke), `web/src/styles.css` with `@import 'tailwindcss'`.
  Scripts: `web:dev`, `web:build`, `web:preview`, `typecheck:web`, `test:e2e`.
- **Dependencies and why:**
  - `react`, `react-dom`: the UI runtime, bundled into the static build only.
  - `vite`, `@vitejs/plugin-react`: dev server, HMR and production build.
  - `tailwindcss`, `@tailwindcss/vite`: styling without a second build step.
  - `@playwright/test`: the browser smoke, Chromium only.
  - `@types/react`, `@types/react-dom`: types for strict mode.
- **Acceptance:** `npm ci` installs everything; `npm run web:build` emits `web/dist`; the gate runs both
  TypeScript configurations.
- **Verification:** the build output and the emitted size in the handoff.

#### T8.3 · Input adapter

- **What:** the only layer that converts text into domain types: dollars to `Money`, percent to integer
  basis points, shares to integers.
- **How:** pure functions under `web/src/lib/`, string arithmetic for percentages so no float reaches the
  domain, domain errors surfaced as messages instead of crashes.
- **Acceptance:** `40.5%` becomes `4050` basis points; `1,000.00` dollars becomes `100000` cents; invalid
  input produces a message, never `NaN`.
- **Verification:** Vitest tests colocated with the adapter in `web/src/lib/`, including the rejection
  cases.

#### T8.4 · Components

- **What:** positions table with editable prices, allocation editor and a rebalance panel.
- **How:** plain React state in one container, no state library, no routing; the synthetic 40/60 example
  preloaded so the page shows the CLI numbers on first paint; semantic table, labelled inputs and text
  status, never colour alone.
- **Acceptance:** editing a price or a weight updates the recommendation; the table shows symbol, held,
  price, value, current, target, delta and action.
- **Verification:** the smoke asserts the numbers; a manual pass checks keyboard focus and labels.

#### T8.5 · Browser smoke

- **What:** one Playwright test over the critical flow, Chromium only.
- **How:** `playwright.config.ts` at the root with `webServer` running the production build and preview on
  a fixed port, `baseURL`, one spec in `web/e2e/`. The assertion is the example: `BUY 4` AAPL, `SELL 2`
  META, residual `$0.00`.
- **Acceptance:** the smoke passes locally from a clean `npm ci` plus browser install, and in CI.
- **Verification:** local run output; a new CI job that installs Chromium and runs the smoke.

#### T8.6 · Documentation and gates

- **What:** keep the repository's documents true after the stack change.
- **How:** PROJECT_CONTEXT (stack, boundaries, layout), AGENTS (commands, gates, dependency rule),
  README (how to run the UI and what it shows), development guide, ADR index, CHANGELOG on close.
- **Acceptance:** every command named in the docs exists; no document claims the UI is deployed.
- **Verification:** run each documented command; link check; line limits.

## Risks

| Risk                                                 | Impact                                  | Mitigation                                           |
| ---------------------------------------------------- | --------------------------------------- | ---------------------------------------------------- |
| Documentation effort exceeds the exercise budget     | Delivery drift                          | MVP closed at T7; the UI is a separate unit          |
| `Position` instead of a stock carrying shares        | Read as a deviation from the assignment | ADR-0003 plus a note in the README                   |
| Publishing private context from the planning session | Public exposure                         | Curated transcript, manual review before commit      |
| Rounding with whole shares                           | Cent-level drift                        | Explicit residual and dedicated tests                |
| Public repository with non-synthetic data            | Privacy                                 | Synthetic fixtures only; secret scan                 |
| Vite cannot resolve the library's `.js` specifiers   | The alias decision fails                | Spike T8.1 first; `dist/` fallback behind a new ADR  |
| Browser download and smoke on every push             | Slower pipeline                         | Separate CI job, Chromium only, no local browsers    |
| UI duplicates algorithm logic                        | Numbers diverge from the CLI            | The adapter only parses; `rebalance()` stays the one |

## Record

The logbook of what was executed lives in `CHANGELOG.md`. This plan does not accumulate history.
