# PLAN — portfolio-management

> Maximum ~300 lines. If it does not fit, the work is two slugs.

**Slug:** `portfolio-management` · **Updated:** 2026-12-29
**Target repo:** `MatiAlevMe/portfolio-management` · **Branch/base:** `main`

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
- README, `AGENTS.md`, specification with the verbatim assignment, ADRs, domain contract, guides.
- `LOG.md` plus a curated conversation transcript.
- CI workflow running the fast gate.

**Outside:**

- Broker integration, real orders, live market data.
- Cash balances, fractional shares, fees, taxes, multi-currency.
- Persistence, backend, accounts.
- Web UI and browser tests (deferred to the extension phase, after submission).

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

| #   | Decision               | Result                                                   |
| --- | ---------------------- | -------------------------------------------------------- |
| D1  | Purpose and visibility | Public repository, portfolio piece                       |
| D2  | Stack                  | TypeScript, Node 22, Vitest                              |
| D3  | Slug ownership         | Repository-owned; the hub does not index it              |
| D4  | Hub footprint          | One entry in the hub's job-search slug, when applying    |
| D5  | Bootstrap              | Foundation commit on `main`, then a worktree             |
| D6  | Quantities             | Whole shares, residual reported                          |
| D7  | Cash                   | No cash; allocations sum to 100%                         |
| D8  | Conversations          | `LOG.md` plus curated transcripts in `docs/logs/`        |
| D9  | Language               | English for all repository documentation                 |
| D10 | Money                  | Integer cents, single currency                           |
| D11 | Allocations            | Strict; a holding without a target is sold to 0%         |
| D12 | Delivery               | MVP first, UI after submission                           |
| D13 | CI/CD                  | Basic CI; no deployment                                  |
| D14 | Gates                  | Fast per unit, full before `main`; no coverage threshold |
| D15 | Phases                 | One slug with phases                                     |
| D16 | Deadline               | None; publish when the gate is green                     |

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

- **What:** React, Vite and Tailwind page over the same library.
- **How:** position table, editable prices, rebalance panel.
- **Acceptance:** the UI reproduces the CLI numbers.
- **Verification:** Playwright Chromium smoke in the full gate; deployment is a separate gate.

## Risks

| Risk                                                 | Impact                                  | Mitigation                                      |
| ---------------------------------------------------- | --------------------------------------- | ----------------------------------------------- |
| Documentation effort exceeds the exercise budget     | Delivery drift                          | Close the MVP at T7; the UI waits               |
| `Position` instead of a stock carrying shares        | Read as a deviation from the assignment | ADR-0003 plus a note in the README              |
| Publishing private context from the planning session | Public exposure                         | Curated transcript, manual review before commit |
| Rounding with whole shares                           | Cent-level drift                        | Explicit residual and dedicated tests           |
| Public repository with non-synthetic data            | Privacy                                 | Synthetic fixtures only; secret scan            |

## Record

The logbook of what was executed lives in `CHANGELOG.md`. This plan does not accumulate history.
