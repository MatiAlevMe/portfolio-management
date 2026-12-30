# LOG — portfolio-management

Chronological record of the conversations that produced this repository. The evaluator explicitly asked
for the conversations to be shared, so this file is part of the deliverable.

**Coverage:** one session, 2026-12-29 (planning) and 2026-12-29/30 UTC (implementation). Messages after
the export are not recorded here; the next session appends its own entry.

**How to read it:** each entry refines a real exchange instead of pasting it. Confirmed decisions are
separated from suggestions and open questions. The faithful transcript is
[`docs/logs/2026-12-29-session-01.md`](docs/logs/2026-12-29-session-01.md); the mechanism is described in
[`docs/guides/logging.md`](docs/guides/logging.md).

---

## Session 1 — 2026-12-29 · Planning

**Context:** the user was preparing a take-home assignment and wanted a plan before writing code.

### User intervention

The user provided the assignment verbatim and asked for an interactive planning session: investigate the
existing template and repository conventions, translate the assignment into requirements, design the
domain and the rebalancing algorithm, and produce a plan that could later be executed. The user asked to
stay in planning mode, to ask every necessary decision through the question tool, and to consider using a
worktree and a draft plan file.

### Assistant response

The assistant inspected the available material before asking anything:

- The documentation template used by the organization is stack-agnostic: `AGENTS.md`, an evergreen
  document set, work slugs, templates and optional modules. It contains no code, no CI and no
  dependencies.
- The target repository did not exist yet.
- The worktree rule already exists in the template and in the private coordination rules, but neither
  defines how to start a repository that has no commits.
- OpenCode can export a session as JSON, which makes a faithful conversation record possible.
- A full application with a web UI, CI/CD and browser tests does not fit the evaluator's stated
  one-hour budget.

### Questions and answers

| Question                            | Answer                                                               |
| ----------------------------------- | -------------------------------------------------------------------- |
| Purpose and visibility              | Public repository, portfolio piece for technical review              |
| Stack                               | TypeScript, Node 22, Vitest                                          |
| Where the canonical work slug lives | Inside the repository; the coordination repository does not index it |
| Coordination footprint              | One entry in the private job-search record, made when applying       |
| Bootstrap versus worktree rule      | Foundation commit on `main`, then a worktree for the implementation  |
| Share quantities                    | Whole shares, with the residual reported                             |
| Cash                                | No cash; allocations sum to 100%                                     |
| Conversation record                 | Curated `LOG.md` plus sanitized transcripts                          |
| Documentation language              | English                                                              |
| Money                               | Integer cents, single currency                                       |
| Allocation rules                    | Strict; a holding without a target is sold to 0%                     |
| Delivery scope                      | Minimal module first; web UI afterwards                              |
| UI stack, if built                  | React, Vite, Tailwind                                                |
| CI/CD                               | Basic CI; no deployment                                              |
| Gates                               | Fast per unit, full before `main`; no coverage threshold             |
| Phases                              | One slug with phases                                                 |
| Deadline                            | None                                                                 |
| ADRs                                | Extensive, in `docs/adr/`, as an explicit exception to the template  |
| Specification location              | `docs/plans/` plus the slug plan                                     |
| Application record                  | Manual, when the repository link is submitted                        |

### Proposal withdrawn

The assistant proposed a pointer row in the private coordination repository's work index. The user
rejected it: that index maps the repository's own open slugs, and a row for a slug owned elsewhere would
duplicate state. The assistant checked the ownership rule and withdrew the proposal. The repository owns
its slug; the coordination repository keeps only the job-search record.

### Open questions

- Whether the web UI is published or kept local.
- Whether a second demo scenario is added.
- Whether the package is ever published to npm.

---

## Session 1 (continued) — 2026-12-29 · Implementation

**Context:** the user approved the plan and the scope and moved the session to build mode.

### User intervention

The user approved the plan and asked for the complete implementation in the same session, including the
repository, the work slug and the documentation, while keeping the chat focused enough to continue later
in another session. The user asked to confirm that the worktree rule and the template rule were already
in force, and to record any decision that needed confirmation.

### Assistant response

- Created the public repository from the documentation template and configured the local identity with
  the GitHub noreply address.
- Adapted the documentation to English: rules, map, context, roadmap, templates, specification with the
  verbatim assignment, six ADRs, the domain contract, and development and logging guides.
- Documented the bootstrap exception: a repository without commits cannot have a worktree, so the
  foundation commit happens once on `main`, and every later unit works in a worktree.
- Implemented the pure domain library: `Money`, `Stock`, `Position`, `Allocation`, `Portfolio` and the
  rebalancing function, with typed errors.
- Wrote the test suite and the CLI demo.

### Technical issues found and resolved

| Issue                                                                                                | Resolution                                                                                         |
| ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| The first algorithm floored each side independently, so purchases could exceed the proceeds of sales | Two passes: size the sales, then fill purchases by largest underweight until the cash is exhausted |
| `opencode session export --sanitize` redacts every message                                           | Export without the flag and curate by hand before committing                                       |

### Confirmed decisions

D1–D16, recorded in [`docs/work/portfolio-management/PLAN.md`](docs/work/portfolio-management/PLAN.md).
One refinement: the allocation-sum tolerance was reduced from ±0.01% to an exact `10000` basis points,
because in integer basis-point space the smallest deviation is already representable and any tolerance
would break the funding invariant.

### Outcome

The repository was published to `origin/main` with the authorization of the user, and the first CI run
on `main` succeeded (`52667173527`, 21 s). The remaining work is the application itself, followed by the
web UI as a separate unit.
