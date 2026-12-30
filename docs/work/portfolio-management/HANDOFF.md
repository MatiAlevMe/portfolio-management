# HANDOFF — portfolio-management

**Slug:** `portfolio-management` · **Status:** `active`
**Updated:** 2026-12-29 · **Session:** foundation
**Branch / base:** `main` · **Repos:** `MatiAlevMe/portfolio-management`

## Goal

Ship a public portfolio management module with a tested rebalancing algorithm and documented
reasoning, as the take-home for the Fintual application.

## Current state

- **Git:** repository created from `work-slug-template` (`4db0b6e`); foundation commit on `main`.
- **Documentation:** `AGENTS.md`, README, docs map, context, roadmap, templates and the slug exist.
- **Decisions:** D1–D16 closed; see `PLAN.md`.
- **Immediate pending:** tooling and the domain library, in a worktree.
- **Pending authorization:** push to `origin` and creation of subsequent commits on the remote.

### Phase status

| Phase | Status | Note |
|---|---|---|
| M0 Foundation | done | Template adapted on `main` |
| M1 Domain | pending | Starts in a worktree |
| M2 Rebalancing | pending | — |
| M3 Documentation and CI | pending | — |
| M4 Web UI | pending | After submission |

### Dated debt

| Debt | Review | Owner | Closure criterion |
|---|---|---|---|
| None | — | `MatiAlevMe` | — |

## Completed in this session

- Created the public repository from the template and cloned it locally.
- Configured the local identity with the GitHub noreply address.
- Rewrote `AGENTS.md` with the verbatim assignment and the repository rules.
- Translated the templates and module maps to English; added `docs/adr/` as the documented exception.
- Removed the unused template modules and the example slug.

**Not touched:** the hub, the template, any remote branch with content, and any dependency.

## Real verification

| Verification | Result |
|---|---|
| `gh repo create` from `work-slug-template` | Succeeded; repository is public |
| `git config --local --get user.email` | `70733014+MatiAlevMe@users.noreply.github.com` |
| Local commit on `main` | See `git log` |

**Not verified:** the toolchain gate does not exist yet; it becomes available in M1.

## Known issues and blockers

1. The bootstrap exception to the worktree rule is documented but not yet exercised for M1.

## Next action

`[manual: user]` — none.

`[agent]` — create the worktree `feat/portfolio-management`, move the session inside, and add the
toolchain with a green fast gate.

## Pending acceptance criteria

- [ ] Fast gate green in the worktree.
- [ ] Domain and rebalancing tests cover every rule in `docs/domains/portfolio/rebalancing.md`.
- [ ] Specification with the verbatim assignment committed.
- [ ] Six ADRs committed.
- [ ] `LOG.md` and the curated transcript committed.
- [ ] CI run green on the branch and on `main`.

## Continuation prompt

```text
Read `AGENTS.md`, `docs/README.md` and `docs/work/portfolio-management/HANDOFF.md`.
Manual action: none.
Agent action: continue with the first unchecked acceptance criterion in the handoff.
If the prompt and the handoff disagree, the handoff wins.
```

## References

- Plan: `PLAN.md`
- Context: `docs/PROJECT_CONTEXT.md`
- Roadmap: `docs/ROADMAP.md`
- Rules: `AGENTS.md`
