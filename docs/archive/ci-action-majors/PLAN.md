# PLAN — ci-action-majors

> Maximum ~300 lines. If it does not fit, the work is two slugs.

**Slug:** `ci-action-majors` · **Updated:** 2026-12-30
**Target repos:** `MatiAlevMe/portfolio-management` · **Branch/base:** `chore/ci-action-majors` ← `main`

## Goal

Close the carried CI debt left by the archived `portfolio-management` slug: move `actions/checkout` and
`actions/setup-node` to their current majors so every run stops warning that the actions target Node 24,
without touching code, tests or the domain.

## Scope

**Inside:**

- `.github/workflows/ci.yml`: bump `actions/checkout@v4` → `@v7` and `actions/setup-node@v4` → `@v7` in
  both jobs (`gate` and `e2e`). Nothing else in the file changes.
- Slug documents: this `PLAN.md` and `HANDOFF.md`.
- `ROADMAP.md`: remove the carried-debt item once the bump is verified on CI.
- `CHANGELOG.md`: record the bump when it is ready to publish.

**Outside:**

- Domain code, tests, the web app, dependencies, lockfile.
- Additional actions, `permissions`, triggers, branch protection, Dependabot or SHA pinning.
- Runners other than `ubuntu-latest`, self-hosted runners, other repositories.

## Context to read

- Rules: `AGENTS.md`
- Context: `docs/PROJECT_CONTEXT.md`
- Roadmap: `docs/ROADMAP.md` (Phase 4 and "Carried debt")
- Docs map: `docs/README.md`
- Approved spec: `docs/plans/2026-12-29-portfolio-mvp.md`
- Debt source: `docs/archive/portfolio-management/HANDOFF.md` → "Carried debt"

## Technical context

Facts the plan assumes. They are checked against the files, not against this text.

| Fact                                                            | Evidence                                                                 |
| --------------------------------------------------------------- | ------------------------------------------------------------------------ |
| The workflow pins `checkout@v4` and `setup-node@v4` in two jobs | `.github/workflows/ci.yml` lines 17, 20, 52, 55                          |
| No other action is used by the workflow                         | `.github/workflows/ci.yml`; Chromium comes from `npx playwright install` |
| Latest majors are `checkout@v7.0.1` and `setup-node@v7.2.0`     | GitHub releases API, checked 2026-12-30                                  |
| Both v7 actions still declare `node-version-file` and `cache`   | `action.yml` at `v7` for both actions, checked 2026-12-30                |
| The workflow triggers only on `push` and `pull_request`         | `.github/workflows/ci.yml` lines 3-5                                     |
| Node is pinned to 22 by `.nvmrc`, and `engines` requires `>=22` | `.nvmrc`; `package.json`                                                 |
| The v7 actions run on the `node24` action runtime               | `runs.using: 'node24'` in both `action.yml` files                        |
| The workflow only reads: no step pushes, tags or comments       | `.github/workflows/ci.yml`                                               |

Breaking changes checked before choosing the target:

| Action       | Change that could matter here                                        | Effect on this workflow                        |
| ------------ | -------------------------------------------------------------------- | ---------------------------------------------- |
| `checkout`   | v5 moves to the `node24` runtime, runner ≥ `v2.327.1`                | None on GitHub-hosted `ubuntu-latest`          |
| `checkout`   | v6 persists credentials to a separate file                           | None: no step uses the git credential          |
| `checkout`   | v7 blocks fork checkout for `pull_request_target` and `workflow_run` | None: the workflow does not use those triggers |
| `setup-node` | v5 enables automatic package-manager caching; v6 limits it to `npm`  | None: `cache: npm` is already explicit         |
| `setup-node` | v7 moves to ESM and adds cache outputs                               | None: inputs used are unchanged                |

## Closed decisions

1. **D1 — Target the current majors: `@v7` for both actions.** Approved by the user on 2026-12-30.
   Alternatives considered: `@v5`, the first major on the `node24` runtime, which is the minimum that
   silences the warning. It lost because it leaves two majors of debt to repay immediately after.
2. **D2 — Two commits: the workflow alone, then the documentation.** Approved by the user on
   2026-12-30. The archived debt requires a commit that touches only the workflow; `AGENTS.md` requires
   documentation to travel with the change. Separate commits satisfy both.
3. **D3 — Do not pin action SHAs in this unit.** Major tags are mutable, but SHA pinning changes the
   maintenance model of the workflow and is not what the debt asks for. Recorded as a known limitation
   in `HANDOFF.md` instead of being decided silently here.

## Open decisions

- None pending. Pushing, CI verification and integration are approval gates at execution time
  (`AGENTS.md` §16), not open scope questions.

## Phase status

Progress and the next action live in `HANDOFF.md`.

## Tasks

### T1 · Bump both action majors in the workflow

- **What:** `checkout@v4` → `@v7` and `setup-node@v4` → `@v7`, in the `gate` and `e2e` jobs.
- **How:** four one-line edits in `.github/workflows/ci.yml`. No other line changes; `with:` inputs stay
  as they are because both still exist in v7.
- **Acceptance criterion:** `rg 'checkout@|setup-node@'` reports only `@v7`; the diff touches only the
  four `uses:` lines.
- **Verification:** `git diff --stat` shows one file and four changed lines; YAML still parses.

### T2 · Documentation of the unit

- **What:** `CHANGELOG.md` entry, `ROADMAP.md` debt removal, and this slug's `PLAN.md` and `HANDOFF.md`.
- **How:** one commit after T1. `ROADMAP.md` loses the carried-debt bullet only after CI proves the
  bump; the `CHANGELOG.md` entry states the observed run.
- **Acceptance criterion:** the debt no longer appears in `ROADMAP.md`; `CHANGELOG.md` cites the CI run
  that verified the bump; no stable document links to `docs/work/`.
- **Verification:** `rg 'checkout@v4|setup-node@v4|Carried debt'` over the tree; relative links resolve.

### T3 · Run the repository gates

- **What:** fast gate in the worktree; full gate before integration.
- **How:** `npm run lint && npm run typecheck && npm run typecheck:web && npm test`, then
  `npm run format:check && npm run build && npm run test:e2e`.
- **Acceptance criterion:** both gates pass without skipped steps.
- **Verification:** record the real output in `HANDOFF.md`. The workflow itself cannot run locally; its
  verification is CI after the authorized push.

### T4 · Publish the branch and read CI

- **What:** push `chore/ci-action-majors`, confirm both CI jobs are green with the v7 actions.
- **How:** requires explicit authorization at execution time (`AGENTS.md` §16).
- **Acceptance criterion:** CI green on the branch; no Node 24 deprecation warning for the two actions.
- **Verification:** `gh run list` / `gh run view` for the branch head.

### T5 · Integrate and close

- **What:** rebase onto `main`, fast-forward merge, push `main`, archive the slug.
- **How:** after T4 is green and the user authorizes integration. Move the slug to
  `docs/archive/ci-action-majors/`, add the row in `docs/README.md` and the closure note in
  `CHANGELOG.md`.
- **Acceptance criterion:** `main` contains the bump; `docs/work/` is empty again; CI on `main` green.
- **Verification:** `git log --oneline main -1`; `gh run list --branch main`.

## Risks

| Risk                                                       | Impact                               | Mitigation                                                           |
| ---------------------------------------------------------- | ------------------------------------ | -------------------------------------------------------------------- |
| v7 needs runner ≥ `v2.327.1`                               | Jobs fail on an old runner           | `ubuntu-latest` is GitHub-managed; CI on the branch confirms it      |
| No local execution of the workflow                         | The bump is unverified until CI runs | Treat CI on the branch as the real gate before integration           |
| Major tags are mutable                                     | Supply-chain exposure                | Recorded as D3; SHA pinning needs its own decision                   |
| `setup-node` v5+ caching semantics                         | Cache behavior could change          | `cache: npm` is explicit, so automatic detection does not apply      |
| Branch was created on a detached HEAD by the worktree tool | Commits could land outside a branch  | Fixed before any edit: worktree switched to `chore/ci-action-majors` |

## Record

The logbook of what was executed lives in `CHANGELOG.md`. This plan does not accumulate history.
