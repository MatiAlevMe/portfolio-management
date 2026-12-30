# ROADMAP — portfolio-management

> Project phases and the order in which they make sense. Future phases are not committed
> requirements. This document does not track progress: state lives in the active slug's handoff and
> completed work lives in `CHANGELOG.md`.

## Phase 0 — Foundations

- Repository created from `work-slug-template` and adapted.
- `AGENTS.md`, `README.md`, `docs/` map, context, roadmap and templates in English.
- Tooling: TypeScript, Vitest, oxlint, Prettier, build and demo scripts.
- Local identity, branch and worktree rules, including the documented bootstrap exception.
- Canonical work slug with `PLAN.md` and `HANDOFF.md`.

**Exit criteria:** a new session can understand the rules, the map, the context and the limits without
rebuilding context, and the toolchain installs and typechecks.

## Phase 1 — Domain and rebalancing

- `Money`, `Stock`, `Position`, `Allocation`, `Portfolio` and typed errors.
- `rebalance()` with target values, deltas, whole-share quantities and residual cash.
- Unit and integration tests covering the algorithm and the edge cases.
- CLI demo that prints the 40/60 example.

**Exit criteria:** the fast gate is green and every acceptance criterion in
`docs/plans/2026-12-29-portfolio-mvp.md` is satisfied.

## Phase 2 — Documentation and delivery

- Specification with the verbatim assignment.
- ADRs, domain contract, development and logging guides.
- `LOG.md` and the curated conversation transcript.
- CI workflow with the fast gate.
- Final read-only review of the diff and the public surface.

**Exit criteria:** the repository is publishable, the full gate is green, CI runs on the branch, and
no private context or personal data reached a commit.

## Phase 3 — Web UI

- React, Vite and Tailwind page over the same domain library.
- Position table, price editing and a rebalance panel.
- Playwright Chromium smoke test for the critical flow.
- Deployment only with explicit authorization, as a separate gate.

**Exit criteria:** the UI reproduces the CLI numbers and the smoke test runs in the full gate.

## Phase 4 — Future, not committed

- Optional cash as an allocation bucket.
- Fractional shares behind an explicit option.
- Minimum trade thresholds configured per portfolio.
- Additional allocation strategies (equal weight, risk parity).

Each idea needs an owner, a scope and a decision before it is committed.

## Carried debt

Not a phase: maintenance that outlives a slug. Each item needs its own `chore` when it is picked up.

- Bump `actions/checkout` and `actions/setup-node` majors: CI warns that v4 runs on Node 24. Carried
  from the closed `portfolio-management` slug; do it in a commit that touches only the workflow.

## Out of scope for now

- Broker integration, real orders, live market data.
- Persistence, accounts, backend or multi-currency.
- Change the stack without an explicit decision.
- Publishing data that is not synthetic.
- Rewriting history without a backup and confirmation.
