# HANDOFF — portfolio-management

**Slug:** `portfolio-management` · **Status:** `active`
**Updated:** 2026-12-30 · **Session:** publication
**Branch / base:** `main` (published) · **Repos:** `MatiAlevMe/portfolio-management`

## Goal

Ship a public portfolio management module with a tested rebalancing algorithm and documented reasoning,
as the take-home for the Fintual application.

## Current state

- **Git:** `main` is published to `origin`; seven commits on top of the template's initial commit.
- **Documentation:** complete for the MVP; specification, ADRs, domain contract, guides, `LOG.md` and
  the curated transcript are published.
- **Decisions:** D1–D16 closed; the allocation sum is exact `10000` basis points.
- **Immediate pending:** the user submits the repository link and records the application.
- **Pending authorization:** none.

### Phase status

| Phase                   | Status  | Note                                 |
| ----------------------- | ------- | ------------------------------------ |
| M0 Foundation           | done    | Template adapted on `main`           |
| M1 Domain               | done    | Six modules, typed errors            |
| M2 Rebalancing          | done    | Two-pass funding, 51 tests           |
| M3 Documentation and CI | done    | Docs published; CI green on `main`   |
| M4 Web UI               | pending | Deferred until after the application |

### Dated debt

| Debt | Review | Owner        | Closure criterion |
| ---- | ------ | ------------ | ----------------- |
| None | —      | `MatiAlevMe` | —                 |

## Completed in this session

- Created the repository from the template and configured the local identity.
- Implemented the domain library, the rebalancing algorithm and the CLI demo.
- Wrote 51 tests, including the funding case that a single flooring pass gets wrong.
- Wrote the specification, six ADRs, the domain contract, the guides and the log; curated the session
  transcript.
- Added the CI workflow, published `main` and confirmed the first green run.

**Not touched:** the coordination repository, the template repository, any other project, any dependency
outside the dev toolchain.

## Real verification

| Verification                      | Result                                             |
| --------------------------------- | -------------------------------------------------- |
| `npm run lint`                    | Passed, no findings                                |
| `npm run typecheck`               | Passed, `tsc --noEmit` clean                       |
| `npm run format:check`            | Passed                                             |
| `npm test`                        | 7 files, 51 tests passed                           |
| `npm run build`                   | Passed, `dist/` generated                          |
| `npm run demo`                    | Printed the 40/60 recommendation, residual `$0.00` |
| Relative links in Markdown        | Checked with a script, no broken links             |
| `PLAN.md` / `HANDOFF.md` size     | 154 / 100 lines, inside the limits                 |
| `gitleaks dir` and `gitleaks git` | No leaks in the working tree or in the history     |
| CI on `main`                      | Run `52667173527`, success, 21 s                   |

**Not verified:** the web UI does not exist yet; it belongs to M4.

## Known issues and blockers

1. None for the MVP. The web UI is deferred by decision, not blocked.

## Next action

`[manual: user]` — submit the repository link in the application and record the take-home in the
private job-search slug, including the submission date.

`[agent]` — none until the application is submitted; then open M4 as a new unit with its own worktree.

## Pending acceptance criteria

- [x] Fast gate green in the worktree.
- [x] Domain and rebalancing tests cover every rule in `docs/domains/portfolio/rebalancing.md`.
- [x] Specification with the verbatim assignment committed.
- [x] Six ADRs committed.
- [x] `LOG.md` and the curated transcript committed.
- [x] CI run green on `main`.

## Continuation prompt

```text
Read `AGENTS.md`, `docs/README.md` and `docs/work/portfolio-management/HANDOFF.md`.
Manual action: confirm whether the application was submitted and the link recorded.
Agent action: if it was submitted, plan M4 (web UI) as a new unit; otherwise, stop.
If the prompt and the handoff disagree, the handoff wins.
```

## References

- Plan: `PLAN.md`
- Context: `docs/PROJECT_CONTEXT.md`
- Roadmap: `docs/ROADMAP.md`
- Rules: `AGENTS.md`
