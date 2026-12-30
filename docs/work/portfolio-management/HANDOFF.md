# HANDOFF — portfolio-management

**Slug:** `portfolio-management` · **Status:** `active`
**Updated:** 2026-12-30 · **Session:** M4 publication
**Branch:** `main` (published) · **Repos:** `MatiAlevMe/portfolio-management`

## Goal

Ship a public portfolio management module with a tested rebalancing algorithm and documented reasoning,
as the take-home for the Fintual application, then extend it with a web UI over the same domain.

## Current state

- **Application:** submitted on 2026-12-30, according to the user. The entry in the private job-search
  hub was reported as recorded; its date and link were not provided in this session.
- **Git:** `feat/web-ui` was pushed, CI ran both jobs green, and the branch was integrated into `main`
  with a fast-forward merge and published. The branch and its worktree were removed after the merge.
- **M4:** shipped. The page renders the 40/60 example, recomputes on price and weight changes, and the
  Chromium smoke runs over the production build in CI.
- **Deployment:** none. The page is local by decision (D18); publishing it needs a separate
  authorization.
- **Pending authorization:** the deployment decision, if any, and closing the slug.

### Phase status

| Phase                   | Status | Note                                 |
| ----------------------- | ------ | ------------------------------------ |
| M0 Foundation           | done   | Template adapted on `main`           |
| M1 Domain               | done   | Six modules, typed errors            |
| M2 Rebalancing          | done   | Two-pass funding, 51 tests           |
| M3 Documentation and CI | done   | Docs published; CI green on `main`   |
| M4 Web UI               | done   | Local page, Chromium smoke, ADR-0007 |

### Dated debt

| Debt                                                           | Review                             | Owner        | Closure criterion                           |
| -------------------------------------------------------------- | ---------------------------------- | ------------ | ------------------------------------------- |
| CI warns that `checkout@v4` and `setup-node@v4` run on Node 24 | Next `chore` touching the workflow | `MatiAlevMe` | Bump the action majors in a separate commit |

## Completed in this session

- Installed React, Vite, Tailwind and Playwright with the user's authorization; the lockfile carries the
  resolved versions.
- Proved the alias before writing UI code: Vite resolves `@portfolio/domain` and the domain's `.js`
  specifiers, in dev and in the production build.
- Wrote the adapter (text to cents, percentages to basis points, shares to integers), the three
  components and the container; the algorithm stays in `Portfolio.rebalance()`.
- Added the Chromium smoke over the production build and a CI job that installs Chromium and runs it.
- Updated AGENTS, PROJECT_CONTEXT, README, the development guide and CHANGELOG with the two TypeScript
  configurations and the new commands.

**Not touched:** existing ADRs, the approved specification, the domain code, the coordination hub, any
other repository, the remote.

## Real verification

| Verification                    | Result                                              |
| ------------------------------- | --------------------------------------------------- |
| `npm run lint`                  | Passed, no findings                                 |
| `npm run typecheck`             | Passed                                              |
| `npm run typecheck:web`         | Passed, both browser and config configurations      |
| `npm test`                      | 9 files, 69 tests passed                            |
| `npm run format:check`          | Passed                                              |
| `npm run build`                 | Passed, domain `dist/` generated                    |
| `npm run web:build`             | Passed: 236.36 kB JS (73.37 kB gzip), 12.82 kB CSS  |
| `npm run demo`                  | Unchanged output, residual `$0.00`                  |
| `npm run test:e2e`              | 1 Chromium test passed (2.0 s)                      |
| Independent read-only review    | No blocker or major; nine minor findings folded in  |
| `npm run web:dev`               | Served on `http://localhost:5173`, HTTP 200         |
| `gitleaks dir` / `gitleaks git` | No leaks in the tree or in the history              |
| Relative links in the docs      | Resolve                                             |
| File size limit (≤1000 lines)   | Largest new file 165 lines                          |
| CI on `feat/web-ui`             | Run `52811623235`: gate 14 s, Chromium smoke, green |

**Not verified:** any deployment, and the browser smoke only runs Chromium. CI on `main` receives the
same tree by fast-forward and runs the same two jobs on every push.

## Known issues and blockers

1. None blocking. The page edits prices and weights only: share counts and the symbol set are fixed by
   design, and adding or removing holdings is not in M4.
2. The UI cannot add a symbol that is only a target: the seed and the editor keep both tables aligned.

## Next action

`[manual: user]` — decide whether the page gets deployed (a separate gate with its own authorization),
and whether the slug closes or stays active for the uncommitted Phase 4 ideas.

`[agent]` — none until that decision. If deployment is approved, it starts from a new unit; if the slug
closes, it moves to `docs/archive/` and updates `CHANGELOG.md` and `docs/README.md`.

## Pending acceptance criteria

- [x] Alias resolution proven in dev and build.
- [x] UI reproduces the CLI numbers and recomputes on change.
- [x] Chromium smoke green locally.
- [x] Fast and full gates green in the worktree.
- [x] Independent review findings resolved or explicitly deferred.
- [x] ADR-0007 written; earlier ADRs untouched.
- [x] CI green for the branch.
- [x] Integration into `main` authorized and executed.
- [ ] Deployment decision, if any, with its own authorization.

## Continuation prompt

```text
Read `AGENTS.md` and `docs/work/portfolio-management/HANDOFF.md`.
M4 is shipped on `main`; the working tree is clean and there is no active branch.
The next decision is the user's: deploy the page (separate gate) or close the slug.
Do not deploy without explicit authorization. If the prompt and the handoff disagree, the handoff wins.
```

## References

- Plan: `PLAN.md` (T8 and D17–D19)
- Decision: `docs/adr/0007-web-ui-over-the-domain-library.md`
- Roadmap: `docs/ROADMAP.md` (Phase 3)
- Rules: `AGENTS.md`
