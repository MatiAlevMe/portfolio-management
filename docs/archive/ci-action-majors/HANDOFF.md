# HANDOFF — ci-action-majors (archived)

**Slug:** `ci-action-majors` · **Status:** `closed`
**Updated:** 2026-12-31 · **Session:** integration, closure and archive
**Branch:** `main` (published) · **Repos:** `MatiAlevMe/portfolio-management`

## Goal

Close the carried CI debt of the archived `portfolio-management` slug by moving `actions/checkout` and
`actions/setup-node` to `@v7` in `.github/workflows/ci.yml`, in a commit that touches only the workflow.

## Current state

- **Closed** on 2026-12-31, the same day the unit opened. The goal is met: `main` pins both actions at
  `@v7` and CI no longer emits the action runtime deprecation warning.
- **Published:** `0336960` (workflow only) and `f1edfcc` (documentation) reached `main` by fast-forward.
  The slug documents were archived with `git mv`, so their history follows them.
- **Nothing remains open here.** New work starts as its own slug under `docs/work/`; this plan and
  handoff are frozen.
- **Decisions:** D1 `@v7` for both actions, D2 two commits with the workflow alone, D3 no SHA pinning.

### Phase status

| Task                   | Status | Note                                                    |
| ---------------------- | ------ | ------------------------------------------------------- |
| T1 Workflow bump       | done   | `0336960`, four lines, one file                         |
| T2 Documentation       | done   | `f1edfcc`                                               |
| T3 Gates               | done   | Fast and full gates green in the worktree and on `main` |
| T4 Push and CI         | done   | Branch runs `52900360753`, `52902109878`                |
| T5 Integrate and close | done   | Fast-forward, `main` run `52962744863`, archived        |

### Dated debt

| Debt                         | Review | Owner     | Closure criterion |
| ---------------------------- | ------ | --------- | ----------------- |
| None introduced by this unit | —      | `<AGENT>` | —                 |

## Completed in this session

- Verified the starting state: clean tree, `main` level with `origin/main`, CI green, no active slug.
- Checked the current majors and their breaking changes against the actions' release notes and
  `action.yml` files before choosing the target; recorded the reasoning in `PLAN.md`.
- Asked and recorded D1 and D2; created the worktree, corrected a detached HEAD onto
  `chore/ci-action-majors`, and installed dependencies.
- Bumped both actions to `@v7` in the `gate` and `e2e` jobs and ran the fast and full gates locally.
- Pushed the workflow commit, observed CI green, then committed the documentation with the real run id
  and retired the debt from `ROADMAP.md`.
- Re-ran the full gate on `main`, fast-forwarded, pushed, and confirmed CI green.
- Archived the slug, updated `docs/README.md`, `CHANGELOG.md` and `LOG.md`, and removed the worktree and
  the branch.

**Not touched:** domain code, tests, the web app, dependencies, the lockfile, `permissions`, triggers,
branch protection or any other repository.

## Real verification

| Verification                                | Result                                    |
| ------------------------------------------- | ----------------------------------------- |
| `git diff --stat` of the bump commit        | 1 file, 4 insertions, 4 deletions         |
| `npm run lint`                              | Passed, no findings                       |
| `npm run typecheck`                         | Passed                                    |
| `npm run typecheck:web`                     | Passed, browser and config configurations |
| `npm test`                                  | 9 files, 69 tests passed                  |
| `npm run format:check`                      | Passed                                    |
| `npm run build`                             | Passed, `dist/` generated                 |
| `npm run test:e2e`                          | 1 Chromium test passed                    |
| CI branch runs `52900360753`, `52902109878` | Both jobs `success`                       |
| CI on `main` after the merge, `52962744863` | Both jobs `success`                       |
| Warning scan of the CI logs                 | No action runtime deprecation warning     |

**Not verified:** nothing outstanding for this unit.

## Known issues and blockers

1. **Action major tags are mutable** (D3). Pinning SHAs would harden the supply chain but changes the
   maintenance model; it needs its own decision and was not taken here.

## Next action

`[manual: user]` — none for this slug. To continue the project, open a new slug; `ROADMAP.md` keeps the
Phase 4 ideas.

`[agent]` — none. The slug is closed and `docs/archive/` is frozen.

## Pending acceptance criteria

- [x] Workflow pins `@v7` for both actions in the `gate` and `e2e` jobs.
- [x] The bump commit touches only `.github/workflows/ci.yml`.
- [x] Fast gate green in the worktree.
- [x] Full gate green in the worktree and on `main`.
- [x] CI green on the branch and on `main`, with no runtime deprecation warning.
- [x] `ROADMAP.md` debt removed and `CHANGELOG.md` updated with the observed runs.
- [x] Integration authorized, executed and pushed; slug archived; worktree and branch removed.

## Continuation prompt

```text
Nothing to continue here: the slug `ci-action-majors` is closed and archived.
Read `AGENTS.md`, `docs/ROADMAP.md` and this handoff only for background.
New work starts as a separate slug under `docs/work/` with its own PLAN.md and HANDOFF.md.
```

## References

- Plan: `PLAN.md` (D1-D3)
- Roadmap: `../../ROADMAP.md`
- Rules: `../../../AGENTS.md`
- Debt source: `../portfolio-management/HANDOFF.md`
