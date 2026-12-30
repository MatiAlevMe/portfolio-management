# SESSION-START — prompts to open a session

## Resume active work

```text
We are in BUILD mode and continue `portfolio-management` in `docs/work/<SLUG>/`.

Read `AGENTS.md`, `docs/PROJECT_CONTEXT.md`, `docs/ROADMAP.md`, `docs/README.md`,
`docs/work/<SLUG>/PLAN.md` and `docs/work/<SLUG>/HANDOFF.md`. Check `git status`, `git branch -vv` and
the latest commits.

Do not modify files yet. Compare the handoff against the files and Git. If they agree, execute the
single next action; if not, explain the difference before acting.
```

## Plan a new slug

```text
We are in PLAN mode. We are going to define `docs/work/<SLUG>/PLAN.md` for `portfolio-management`.

Read `AGENTS.md`, `docs/PROJECT_CONTEXT.md`, `docs/ROADMAP.md` and `docs/README.md`.
Propose goal, scope, out of scope, open decisions, verifiable tasks and risks.
Do not modify files yet.
```

## Implement one unit

```text
We are in BUILD mode. Implement a single verifiable unit from `docs/work/<SLUG>/PLAN.md`.
Before starting, read the plan and the handoff. When done, run the real verification, update the
handoff and do not publish without authorization.
```

## Bounded change without a slug

```text
We are in BUILD mode. This task does not need `docs/work/<SLUG>/`: it is a bounded documentation or
configuration change. Read `AGENTS.md`, `docs/README.md` and the affected files; check `git status`
and the branch. Work on a local `chore/<topic>` branch, with atomic commits and real verification.
Do not create `PLAN.md` or `HANDOFF.md`. If the scope grows, stop and propose a slug. Do not publish
without authorization.
```

## Review a batch

```text
We are in PLAN mode. Review the batch of `<BRANCH>` against `main`.
Compare documentation with the files and with Git; classify findings by severity.
Do not modify files. When done, request explicit approval.
```

## Start a project from the template

```text
We are going to adapt this template to `<PROJECT_NAME>`.
Follow `ADOPTING.md`, replace the placeholders and delete the modules you do not use.
Do not publish or change the global Git configuration without authorization.
```
