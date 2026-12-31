# LOG — portfolio-management

Chronological record of the conversations that produced this repository. The evaluator explicitly asked
for the conversations to be shared, so this file is part of the deliverable.

**Coverage:** sessions from 2026-12-29 to 2026-12-31: planning, M4 planning, M4 implementation,
publication, closure of the first slug, and the CI action-major chore. Only the first has an exported
transcript in [`docs/logs/`](docs/logs/); the later ones are summarized here. Messages after this entry
are not recorded here; the next session appends its own entry.

**How to read it:** each entry refines a real exchange instead of pasting it. Confirmed decisions are
separated from suggestions and open questions. The faithful transcript of the first session is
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

D1–D16, recorded in [`docs/archive/portfolio-management/PLAN.md`](docs/archive/portfolio-management/PLAN.md).
One refinement: the allocation-sum tolerance was reduced from ±0.01% to an exact `10000` basis points,
because in integer basis-point space the smallest deviation is already representable and any tolerance
would break the funding invariant.

### Outcome

The repository was published to `origin/main` with the authorization of the user, and the first CI run
on `main` succeeded (`52667173527`, 21 s). The remaining work is the application itself, followed by the
web UI as a separate unit.

---

## Session 2 — 2026-12-30 · M4 planning

**Context:** the user returned in build mode to continue after the application, with the web UI as the
next unit.

### User intervention

The user asked to read the rules, the map, the context, the roadmap, the slug plan and the handoff, and
to verify `git status`, the recent log and that `main` equals `origin/main`. The user set a manual
condition: the agent had to confirm whether the application had been sent and the take-home recorded in
the private job-search hub, and stop if it had not. If it had, the user asked to plan M4 — React, Vite,
Tailwind and a Playwright smoke — as a new unit with its own worktree and a `feat/` branch, without
publishing or deploying. The user also asked not to rewrite the existing ADRs and not to touch the hub
beyond what was already decided.

### Assistant response

- Verified the repository state before touching anything: clean tree, `main` equal to `origin/main` at
  `4b69946`, no branch other than `main`.
- Did not assume the submission. Asked through the question tool; the user answered that the application
  was sent and the take-home recorded. The date and link of the record were not provided.
- Read ADR-0005 and the approved specification, and identified the conflict to resolve: the MVP
  deliberately shipped without a UI, so M4 needs its own decision instead of an edited record.
- Asked how the UI should consume the domain. Options: source alias, compiled `dist/`, or npm
  workspaces. The user chose the source alias.
- Created the `feat/web-ui` worktree with the OpenCode tool, moved the session inside and wrote the plan.

### Confirmed decisions

D17 — the UI consumes `@portfolio/domain` resolved to `src/index.ts`, in the same npm package.
D18 — the UI stays local; deployment is a separate gate with explicit authorization.
D19 — the browser smoke is Chromium only, one critical flow, part of the full gate and CI.

Recorded in [`docs/archive/portfolio-management/PLAN.md`](docs/archive/portfolio-management/PLAN.md) and in
[ADR-0007](docs/adr/0007-web-ui-over-the-domain-library.md).

### Open questions

- Whether Vite resolves the library's NodeNext `.js` specifiers to `.ts`. If it does not, the fallback is
  the compiled `dist/`, which needs a new ADR superseding ADR-0007.
- Which host, if any, receives the UI; today nothing is deployed.

### Outcome

M4 is planned, not implemented: no dependency was installed, no browser was downloaded and no `web/`
file exists. The work sits on `feat/web-ui` in its own worktree and was not pushed. The next step needs
the user's authorization to add the UI dependencies.

---

## Session 2 (continued) — 2026-12-30 · M4 implementation

**Context:** the user authorized the full implementation of M4, including the dependency install and the
Chromium download, under the same restrictions: no publishing, no deployment, no rewriting of earlier
ADRs.

### User intervention

The user approved installing the UI dependencies and downloading Chromium, and asked to continue the
implementation in the same session.

### Assistant response

- Installed React, Vite, Tailwind, Playwright and their types; recorded the resolved versions and left
  the lockfile in the change.
- Ran the resolution spike before writing UI code: Vite resolved the domain alias and the library's
  NodeNext `.js` specifiers to their `.ts` sources, so the fallback in ADR-0007 was not needed.
- Built the adapter (prices to cents, percentages to basis points without floating point), the three
  components and the container, seeded with the 40/60 example, and kept every computation in
  `Portfolio.rebalance()`.
- Added the Chromium smoke over the production build, the CI job, and the documentation that had to
  change with the stack.

### Technical issues found and resolved

| Issue                                                                    | Resolution                                                                  |
| ------------------------------------------------------------------------ | --------------------------------------------------------------------------- |
| Vite 8 preview bound to `::1`, so the configured `127.0.0.1` URL failed  | Serve the preview with `--host 127.0.0.1` and keep the strict port          |
| The smoke expected a `$1.00` residual after raising META to 550          | The page was right: sales are $1,100 and purchases $1,000, residual $100.00 |
| `exactOptionalPropertyTypes` rejected `workers: undefined` in Playwright | Omit the property instead of setting it to `undefined`                      |

### Confirmed decisions

D17–D19 stand as planned. No new decision was needed: ADR-0007's alias resolved as expected and the
page stays local.

### Outcome

The UI is implemented and the full gate is green in the worktree: 69 unit tests, one Chromium smoke,
both typecheck configurations, lint, format, the domain build and the web build. An independent
read-only review found no blocker or major defect; its nine minor findings were fixed in the same unit.
Nothing was pushed and nothing was deployed. Integration still needs the user's authorization.

---

## Session 2 (continued) — 2026-12-30 · M4 publication

**Context:** the implementation passed review and the full gate, and the user authorized publishing and
integrating it without deploying.

### User intervention

The user authorized pushing `feat/web-ui`, running CI, integrating into `main` and pushing it.

### Assistant response

- Pushed the branch and waited for both CI jobs: the fast gate and the Chromium smoke.
- Recorded the published state, the CI run and a dated debt for the action-runtime warning.
- Rebased onto `origin/main`, re-ran the gate, merged with a fast-forward and pushed `main`.

### Outcome

M4 is published on `main`. The web page stays local by decision; deploying it and closing the slug are
the user's next decisions. The branch and its worktree are removed after the merge.

---

## Session 3 — 2026-12-30 · Slug closure

**Context:** M4 was published on `main`, the tree was clean and there was no active branch. The only open
item was the user's decision between deploying the page, closing the slug or leaving it active.

### User intervention

The user asked the agent to open with that decision and to execute only the approved option, then chose
to close and archive the slug.

### Assistant response

- Asked the decision with the question tool, closure first, deployment second, leaving it active third;
  the answer was recorded instead of assumed.
- Closed the handoff, moved the slug to `docs/archive/portfolio-management/` with `git mv`, and updated
  `CHANGELOG.md`, `docs/README.md`, `ROADMAP.md` and this log.
- Ran the fast gate, the full gate and the secret scan, then asked for authorization before publishing.

### Questions and answers

| Question                                        | Answer                                |
| ----------------------------------------------- | ------------------------------------- |
| What should this session do with the open item? | Close and archive the slug; no deploy |

### Confirmed decisions

- D20 — the slug closes on 2026-12-30. Deployment is not pursued; the page stays local by D18.
- The CI action-major warning moves to `ROADMAP.md` as carried debt, so the archive does not hide it.

### Outcome

The slug is archived and the repository has no active work. New work starts as its own slug; the roadmap
keeps the Phase 4 ideas and the carried debt.

---

## Session 4 — 2026-12-31 · CI action majors

**Context:** no slug was active. `main` was clean, level with `origin/main`, with CI green; the only
pending item was the maintenance debt that `ROADMAP.md` carried from the closed slug.

### User intervention

The user asked the agent to confirm the state of the tree and the remote, then to open a decision on the
next unit instead of starting work: the carried debt, one Phase 4 idea, or another request. The user chose
the carried debt, answered the two decisions of the unit, authorized the push of the branch, later
reported that `npm run web:dev` failed in the primary tree and asked how to exercise the UI and whether the
README covered it, and finally authorized integration and closure.

### Assistant response

- Read the rules, the roadmap and the archived handoff; verified a clean tree, `main` level with
  `origin/main` (`0 0`) and CI green, and confirmed the debt was still present in the workflow.
- Checked the current action majors and their breaking changes against the release notes and the
  `action.yml` files before proposing a target, instead of assuming the version in the roadmap note.
- Asked the two decisions, created the worktree (fixing a detached HEAD onto the branch), bumped both
  actions in the two jobs, and ran the fast and full gates.
- Pushed the workflow-only commit, read CI green with no runtime warning, then committed the
  documentation with the observed run and retired the debt from `ROADMAP.md`.
- Diagnosed the `web:dev` failure as a stale `node_modules` in the primary tree, older than the lockfile:
  `package.json` and `package-lock.json` already declared the missing packages. Ran `npm ci` there after
  approval and confirmed the dev server answered `HTTP 200`.
- Re-ran the full gate on `main`, fast-forwarded, pushed, confirmed CI green, archived the slug and
  updated the documents.

### Questions and answers

| Question                                                | Answer                                         |
| ------------------------------------------------------- | ---------------------------------------------- |
| Which unit should open next?                            | The carried CI action-major debt               |
| Which major should the actions pin?                     | `@v7` for both                                 |
| How should the unit be committed?                       | Two commits: workflow only, then documentation |
| Authorize pushing the branch?                           | Yes                                            |
| Fix the primary tree's `node_modules`?                  | Yes, run `npm ci`                              |
| Add a README note about refreshing dependencies?        | No, the README is enough                       |
| Authorize integration into `main` and closing the slug? | Yes: integrate, close and clean up             |

### Confirmed decisions

- D1 — both actions move to `@v7`, the current majors.
- D2 — the bump commit touches only the workflow; documentation travels in a second commit.
- D3 — action SHAs are not pinned in this unit; it is a separate decision with its own trade-offs.
- The README is not changed: `npm ci` is already part of the quickstart.

### Suggestions and open items

- SHA pinning remains a suggestion, recorded as a known limitation, not an approved decision.
- The `web:dev` failure was a local environment issue: no repository change was made for it.

### Outcome

`main` pins `actions/checkout@v7` and `actions/setup-node@v7`, CI is green with no action runtime warning,
the debt is gone from `ROADMAP.md`, and the slug is archived. The branch and its worktree were removed.
