# HANDOFF — portfolio-management

**Slug:** `portfolio-management` · **Status:** `active`
**Updated:** 2026-12-30 · **Session:** M4 planning
**Branch:** `feat/web-ui` in its own worktree, based on `main@4b69946` · **Repos:** `MatiAlevMe/portfolio-management`

## Goal

Ship a public portfolio management module with a tested rebalancing algorithm and documented reasoning,
as the take-home for the Fintual application, then extend it with a web UI over the same domain.

## Current state

- **Git:** `main` is clean and equal to `origin/main` at `4b69946`; the M4 work lives on `feat/web-ui` in
  its own worktree and is not published.
- **Application:** the user confirmed on 2026-12-30 that the application was submitted and the take-home
  recorded in the private job-search hub. The date and link of that record were not provided in this
  session, so they are not reproduced here.
- **M4:** planned only. No dependency was installed, no `web/` file exists and no browser was downloaded.
- **Decisions:** D1–D19 closed; D17–D19 came from this session (see `PLAN.md`).
- **Pending authorization:** adding the UI dependencies and downloading Chromium, which AGENTS §16
  requires to be approved at the moment of execution.

### Phase status

| Phase                   | Status   | Note                                          |
| ----------------------- | -------- | --------------------------------------------- |
| M0 Foundation           | done     | Template adapted on `main`                    |
| M1 Domain               | done     | Six modules, typed errors                     |
| M2 Rebalancing          | done     | Two-pass funding, 51 tests                    |
| M3 Documentation and CI | done     | Docs published; CI green on `main`            |
| M4 Web UI               | planning | ADR-0007 accepted; implementation not started |

### Dated debt

| Debt | Review | Owner        | Closure criterion |
| ---- | ------ | ------------ | ----------------- |
| None | —      | `MatiAlevMe` | —                 |

## Completed in this session

- Read the rules, the map, the context, the roadmap, the slug plan and the previous handoff; confirmed
  `main` is clean and equal to `origin/main`.
- Asked for the submission status instead of assuming it; the user confirmed it was sent and recorded.
- Wrote ADR-0007: one package, the UI under `web/`, domain consumed through the `@portfolio/domain` alias
  to `src/index.ts`, dependencies confined to the bundle, deployment out of scope.
- Expanded T8 into six verifiable tasks (resolution spike, scaffold, adapter, components, smoke, docs and
  gates) with acceptance criteria, a dependency inventory and new risks.
- Recorded decisions D17–D19 and the session in `LOG.md`.

**Not touched:** existing ADRs, the approved specification, the domain code, the coordination hub, any
other repository, the remote.

## Real verification

| Verification                         | Result                                          |
| ------------------------------------ | ----------------------------------------------- |
| `git status --short --branch` (main) | Clean, `main...origin/main`                     |
| `git rev-parse main origin/main`     | Both `4b6994649ba7ffb5de7d98a29835cc10d04a7890` |
| `git log --oneline -8`               | Seven commits above the template's first        |
| Branch and worktree                  | `feat/web-ui` created, session moved inside     |
| Prettier check on the four docs      | Clean after `--write`                           |
| Relative links in the changed docs   | Resolve; the checker reported no missing target |
| `PLAN.md` / `HANDOFF.md` size        | 225 / 111 lines, inside the limits              |

**Not verified:** the web UI does not exist. Whether Vite resolves the library's `.js` specifiers is the
first task after authorization. No dependency was installed and no browser test ran.

## Known issues and blockers

1. **Blocking:** the UI dependencies and the Chromium download need explicit authorization (AGENTS §16).
2. Unknown until T8.1: whether the alias resolves NodeNext `.js` imports to `.ts` under Vite. The
   documented fallback is the compiled `dist/`, which requires a new ADR superseding ADR-0007.
3. The TypeScript configuration now has to exist twice, browser and Node; T8.2 must keep them from
   including each other.

## Next action

`[manual: user]` — authorize, in this branch, `npm install` of the UI dependencies listed in T8.2 and
`npx playwright install chromium`.

`[agent]` — after that authorization, run T8.1: prove the alias resolves the domain from Vite's dev
server and from a production build, and stop to propose the `dist/` fallback if it does not.

## Pending acceptance criteria

- [x] `main` verified clean and equal to `origin/main`.
- [x] Submission status confirmed with the user instead of assumed.
- [x] ADR-0007 written without modifying ADR-0005 or the approved specification.
- [x] M4 broken into verifiable tasks with acceptance and verification.
- [ ] UI dependencies installed with authorization.
- [ ] Alias resolution proven in dev and build.
- [ ] UI reproduces the CLI numbers.
- [ ] Chromium smoke green locally and in CI.
- [ ] Full gate green before any integration.

## Continuation prompt

```text
Read `AGENTS.md`, `docs/work/portfolio-management/HANDOFF.md` and
`docs/work/portfolio-management/PLAN.md` (T8). Work in the `feat/web-ui` worktree.
Start with T8.1: prove that Vite resolves `@portfolio/domain` to `src/index.ts`, including its `.js`
specifiers, in dev and build. If the install authorization is missing, stop and ask for it.
Never publish or deploy; do not modify ADR-0005 or the approved specification.
If the prompt and the handoff disagree, the handoff wins.
```

## References

- Plan: `PLAN.md` (T8 and D17–D19)
- Decision: `docs/adr/0007-web-ui-over-the-domain-library.md`
- Roadmap: `docs/ROADMAP.md` (Phase 3)
- Rules: `AGENTS.md`
