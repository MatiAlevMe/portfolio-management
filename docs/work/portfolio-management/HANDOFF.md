# HANDOFF — portfolio-management

**Slug:** `portfolio-management` · **Status:** `active`
**Updated:** 2026-12-29 · **Session:** implementation
**Branch / base:** `feat/portfolio-management` → `main` · **Repos:** `MatiAlevMe/portfolio-management`

## Goal

Ship a public portfolio management module with a tested rebalancing algorithm and documented reasoning,
as the take-home for the Fintual application.

## Current state

- **Git:** foundation commit on `main`; the module, tests, docs and CI are committed on
  `feat/portfolio-management` and integrated locally.
- **Documentation:** complete for the MVP; specification, ADRs, domain contract, guides, `LOG.md` and
  the curated transcript are present.
- **Decisions:** D1–D16 closed; the allocation sum is exact `10000` basis points.
- **Immediate pending:** publish the branch and confirm a green CI run.
- **Pending authorization:** `git push` to `origin`.

### Phase status

| Phase                   | Status  | Note                            |
| ----------------------- | ------- | ------------------------------- |
| M0 Foundation           | done    | Template adapted on `main`      |
| M1 Domain               | done    | Six modules, typed errors       |
| M2 Rebalancing          | done    | Two-pass funding, 51 tests      |
| M3 Documentation and CI | done    | Docs complete; workflow added   |
| M4 Web UI               | pending | Deferred until after submission |

### Dated debt

| Debt                       | Review               | Owner        | Closure criterion                      |
| -------------------------- | -------------------- | ------------ | -------------------------------------- |
| Green CI run on the remote | After the first push | `MatiAlevMe` | A workflow run shows success on `main` |

## Completed in this session

- Created the repository from the template and configured the local identity.
- Implemented the domain library, the rebalancing algorithm and the CLI demo.
- Wrote 51 tests, including the funding case that a single flooring pass gets wrong.
- Wrote the specification, six ADRs, the domain contract, the guides and the log; curated the session
  transcript.
- Added the CI workflow.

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

**Not verified:** the CI workflow has never run on GitHub; it is unverified until the first push.

## Known issues and blockers

1. Publication requires explicit authorization.
2. The worktree and the branch are already removed; only publication remains.

## Next action

`[manual: user]` — authorize `git push` of `main` to `origin`, which publishes the take-home.

`[agent]` — after authorization, push `main`, watch the workflow run and record the result in this
handoff.

## Pending acceptance criteria

- [x] Fast gate green in the worktree.
- [x] Domain and rebalancing tests cover every rule in `docs/domains/portfolio/rebalancing.md`.
- [x] Specification with the verbatim assignment committed.
- [x] Six ADRs committed.
- [x] `LOG.md` and the curated transcript committed.
- [ ] CI run green on `main`.

## Continuation prompt

```text
Read `AGENTS.md`, `docs/README.md` and `docs/work/portfolio-management/HANDOFF.md`.
Manual action: authorize the push if it has not been done.
Agent action: push `main`, confirm the CI run and record the result in this handoff.
If the prompt and the handoff disagree, the handoff wins.
```

## References

- Plan: `PLAN.md`
- Context: `docs/PROJECT_CONTEXT.md`
- Roadmap: `docs/ROADMAP.md`
- Rules: `AGENTS.md`
