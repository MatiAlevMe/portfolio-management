# HANDOFF — ci-action-majors

> Maximum ~175 lines. Not a logbook: detail lives in `PLAN.md` or the slug's guides.

**Slug:** `ci-action-majors` · **Status:** `active`
**Updated:** 2026-12-31 · **Session:** bump implemented and verified on CI; waiting on integration
**Branch / base:** `chore/ci-action-majors` → `main` · **Repos:** `MatiAlevMe/portfolio-management`

## Goal

Close the carried CI debt of the archived `portfolio-management` slug by moving `actions/checkout` and
`actions/setup-node` to `@v7` in `.github/workflows/ci.yml`, in a commit that touches only the workflow.

## Current state

- **Git:** worktree `/Users/arakito/.local/share/opencode/worktree/9eafd8/ci-action-majors` on
  `chore/ci-action-majors`, based on `main` at `57ef496`.
  - `0336960` `chore(ci): actualizar actions/checkout y actions/setup-node a v7` — workflow only, four
    lines. Pushed.
  - A second commit carries this documentation, `CHANGELOG.md` and `ROADMAP.md`.
- **Decision taken:** D1 `@v7` for both actions; D2 two commits, workflow first; D3 no SHA pinning.
- **Verification:** local fast and full gates green; CI run `52900360753` on `0336960` green in both
  jobs, with no runtime deprecation warning.
- **Immediate pending:** push the docs commit and read CI again (authorized push of this branch), then
  integration into `main`.
- **Pending authorization:** integrating `chore/ci-action-majors` into `main` (T5), and the closure
  commit that archives the slug.

### Phase status

| Task                   | Status  | Note                                             |
| ---------------------- | ------- | ------------------------------------------------ |
| T1 Workflow bump       | done    | `0336960`, four lines, one file                  |
| T2 Documentation       | done    | `CHANGELOG.md`, `ROADMAP.md`, slug docs          |
| T3 Gates               | done    | Fast and full gates green locally                |
| T4 Push and CI         | done    | Run `52900360753`: both jobs green, warning gone |
| T5 Integrate and close | blocked | Waits on explicit integration authorization      |

### Dated debt

| Debt                         | Review | Owner     | Closure criterion |
| ---------------------------- | ------ | --------- | ----------------- |
| None introduced by this unit | —      | `<AGENT>` | —                 |

## Completed in this session

- Verified the starting state: clean tree, `main` level with `origin/main` (`0 0`), CI green on
  `57ef496`, no active slug, no extra worktrees.
- Checked current majors and their breaking changes against the actions' release notes and `action.yml`
  files before proposing a target; recorded the reasoning in `PLAN.md`.
- Asked and recorded D1 and D2; created the worktree, fixed the detached HEAD onto
  `chore/ci-action-majors`, and installed dependencies.
- Bumped both actions to `@v7` in the `gate` and `e2e` jobs; ran the fast and full gates locally.
- Pushed `0336960` with authorization and observed CI green; retired the debt in `ROADMAP.md` and wrote
  the `CHANGELOG.md` entry with the observed run.

**Not touched:** domain code, tests, the web app, dependencies, the lockfile, `permissions`, triggers,
branch protection, `docs/README.md`, `LOG.md` (updated at closure), any other repository.

## Real verification

| Verification                                           | Result                                    |
| ------------------------------------------------------ | ----------------------------------------- |
| `git rev-list --left-right --count origin/main...main` | `0 0` before the worktree was created     |
| `git diff --stat` after the bump                       | 1 file, 4 insertions, 4 deletions         |
| `npm run lint`                                         | Passed, no findings                       |
| `npm run typecheck`                                    | Passed                                    |
| `npm run typecheck:web`                                | Passed, browser and config configurations |
| `npm test`                                             | 9 files, 69 tests passed                  |
| `npm run format:check`                                 | Passed                                    |
| `npm run build`                                        | Passed, `dist/` generated                 |
| `npm run test:e2e`                                     | 1 Chromium test passed                    |
| CI `52900360753` on `0336960`                          | Both jobs `success`                       |
| Warning scan of the CI log                             | No action runtime deprecation warning     |

**Not verified:** CI on the final head of the branch until the docs commit is pushed; CI on `main` after
integration.

## Known issues and blockers

1. **Integration needs authorization.** The bump is verified on the branch, not yet on `main`.
2. **Action major tags are mutable** (D3). SHA pinning is a separate decision with its own trade-offs.
3. **The worktree tool created a detached HEAD.** A later session must confirm the branch before
   committing instead of trusting the tool's output.

## Next action

`[manual: user]` — authorize the integration of `chore/ci-action-majors` into `main` when asked.

`[agent]` — fetch and rebase onto `main`, run the full gate again, fast-forward merge, push `main`, then
archive this slug and update `CHANGELOG.md`, `docs/README.md` and `LOG.md`.

## Pending acceptance criteria

- [x] Workflow pins `@v7` for both actions in the `gate` and `e2e` jobs.
- [x] The bump commit touches only `.github/workflows/ci.yml`.
- [x] Fast gate green in the worktree.
- [x] Full gate green.
- [x] CI green on `chore/ci-action-majors` with no Node 24 warning for the actions.
- [x] `ROADMAP.md` debt removed and `CHANGELOG.md` updated with the observed run.
- [ ] Integration into `main` authorized and executed; slug archived.

## Continuation prompt

```text
Read `AGENTS.md`, `docs/README.md` and `docs/work/ci-action-majors/HANDOFF.md`.
Manual action: authorize integration into `main` if you agree with the result.
Agent action: rebase `chore/ci-action-majors` onto `main`, run the full gate, fast-forward merge, push
`main`, then archive the slug and update `CHANGELOG.md`, `docs/README.md` and `LOG.md`.
If the prompt and the handoff disagree, the handoff wins. Confirm the manual action before executing.
```

## References

- Plan: `PLAN.md`
- Context: `docs/PROJECT_CONTEXT.md`
- Roadmap: `docs/ROADMAP.md`
- Rules: `AGENTS.md`
- Debt source: `docs/archive/portfolio-management/HANDOFF.md`
