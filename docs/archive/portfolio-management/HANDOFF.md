# HANDOFF — portfolio-management (archived)

**Slug:** `portfolio-management` · **Status:** `closed`
**Updated:** 2026-12-30 · **Session:** slug closure
**Branch:** `main` (published) · **Repos:** `MatiAlevMe/portfolio-management`

## Goal

Ship a public portfolio management module with a tested rebalancing algorithm and documented reasoning,
as the take-home for the Fintual application, then extend it with a web UI over the same domain.

## Current state

- **Closed** on 2026-12-30 by the user's decision, after M4 shipped and was published on `main`. The
  goal above is met: the module, its documentation and the local web page are on the permanent branch.
- **Deployment:** declined. The page stays local by decision (D18); publishing it needs its own
  authorization and would begin a new unit, not this slug.
- **Nothing remains open here.** New work starts as a separate slug under `docs/work/`; this slug and
  its plan are frozen.
- **Application:** submitted on 2026-12-30, according to the user. The entry in the private job-search
  hub was reported as recorded; its date and link were not provided in any session.

### Phase status

| Phase                   | Status | Note                                 |
| ----------------------- | ------ | ------------------------------------ |
| M0 Foundation           | done   | Template adapted on `main`           |
| M1 Domain               | done   | Six modules, typed errors            |
| M2 Rebalancing          | done   | Two-pass funding, 51 tests           |
| M3 Documentation and CI | done   | Docs published; CI green on `main`   |
| M4 Web UI               | done   | Local page, Chromium smoke, ADR-0007 |

### Carried debt

The slug left one dated debt before freezing, moved to `ROADMAP.md` so it is not lost with the archive:

| Debt                                                           | Closure criterion                           |
| -------------------------------------------------------------- | ------------------------------------------- |
| CI warns that `checkout@v4` and `setup-node@v4` run on Node 24 | Bump the action majors in a separate commit |

## Completed in this session

- Asked the pending decision through the question tool and recorded the answer: close and archive the
  slug, do not deploy.
- Moved the slug to `docs/archive/portfolio-management/` with `git mv`, so history follows the files.
- Closed this handoff, recorded the closure in `CHANGELOG.md`, listed the archived path in
  `docs/README.md`, carried the CI debt to `ROADMAP.md` and logged the session in `LOG.md`.

**Not touched:** code, tests, the workflow, dependencies, ADRs, the approved specification, the
coordination hub, any other repository, the remote.

## Real verification

| Verification                    | Result                                         |
| ------------------------------- | ---------------------------------------------- |
| `npm run lint`                  | Passed, no findings                            |
| `npm run typecheck`             | Passed                                         |
| `npm run typecheck:web`         | Passed, both browser and config configurations |
| `npm test`                      | 9 files, 69 tests passed                       |
| `npm run format:check`          | Passed                                         |
| `npm run build`                 | Passed, domain `dist/` generated               |
| `npm run demo`                  | Unchanged output, residual `$0.00`             |
| Relative links in the docs      | Resolve, including the archived paths          |
| `gitleaks dir` / `gitleaks git` | No leaks in the tree or in the history         |
| CI on `main` after the merge    | Green, same two jobs as the branch             |

**Not verified:** any deployment, which is out of scope by decision. Earlier numbers in this table come
from the M4 session; they are kept as the historical record of the published branch, not re-measured
now.

## Known issues and blockers

None for this slug. A future unit must recall two M4 limits if it reopens the UI: prices and weights are
the only editable inputs, and a symbol that exists only as a target cannot be added.

## Next action

`[manual: user]` — none for this slug. To continue the project, open a new slug; `ROADMAP.md` keeps the
Phase 4 ideas and the CI action-major debt.

`[agent]` — none. The slug is closed and `docs/archive/` is frozen.

## Pending acceptance criteria

- [x] Alias resolution proven in dev and build.
- [x] UI reproduces the CLI numbers and recomputes on change.
- [x] Chromium smoke green locally.
- [x] Fast and full gates green in the worktree.
- [x] Independent review findings resolved or explicitly deferred.
- [x] ADR-0007 written; earlier ADRs untouched.
- [x] CI green for the branch.
- [x] Integration into `main` authorized and executed.
- [x] Deployment decision taken: declined by the user on 2026-12-30.
- [x] Slug archived with `CHANGELOG.md` and `docs/README.md` updated.

## Continuation prompt

```text
Nothing to continue here: the slug `portfolio-management` is closed and archived.
Read `AGENTS.md`, `docs/ROADMAP.md` and this handoff only for background.
New work starts as a separate slug under `docs/work/` with its own PLAN.md and HANDOFF.md.
```

## References

- Plan: `PLAN.md` (T8 and D17–D19)
- Decision: `../../adr/0007-web-ui-over-the-domain-library.md`
- Roadmap: `../../ROADMAP.md`
- Rules: `../../../AGENTS.md`
