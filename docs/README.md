# docs/ — map

Documentation for `portfolio-management`. If a document does not fit one of these locations, it is not
written.

| Folder / file        | Contains                                                       | Read…                    | Updated                               |
| -------------------- | -------------------------------------------------------------- | ------------------------ | ------------------------------------- |
| `PROJECT_CONTEXT.md` | What the project is, architecture and stable decisions         | always at the start      | when architecture or contract changes |
| `ROADMAP.md`         | Phases and future work not yet committed                       | when planning            | when a phase closes                   |
| `plans/`             | Approved specifications, including the verbatim assignment     | when implementing        | only with authorization               |
| `work/`              | `<slug>/PLAN.md` and `<slug>/HANDOFF.md`; the rest is optional | only the active task     | every session                         |
| `templates/`         | PLAN, HANDOFF, SESSION-START, REQ and ADR templates            | when creating a document | rarely                                |
| `archive/`           | Closed or deferred work, frozen                                | only for background      | never                                 |
| `guides/`            | Development, logging and operation procedures                  | when running a procedure | when the procedure changes            |
| `domains/`           | Technical map of the portfolio domain and its algorithm        | when changing the domain | in the same commit as the change      |
| `adr/`               | Architecture decision records and their index                  | before changing a design | when a decision is made               |
| `logs/`              | Sanitized transcripts of the conversations                     | when auditing the log    | when a session is exported            |

## Nature of the documents

| Document                 | Nature                       | Updated                          |
| ------------------------ | ---------------------------- | -------------------------------- |
| `AGENTS.md`              | Evergreen                    | rules and commands               |
| `PROJECT_CONTEXT.md`     | Evergreen                    | architecture or contract         |
| `ROADMAP.md`             | Evergreen                    | phases, not progress             |
| `README.md`              | Evergreen                    | usage or structure; no state     |
| `docs/README.md`         | Evergreen                    | structure                        |
| `templates/`             | Evergreen                    | rarely                           |
| `guides/`                | Living                       | when the procedure changes       |
| `domains/`               | Living                       | in the same commit as the change |
| `plans/`                 | Stable/approved              | only with authorization          |
| `adr/`                   | Stable                       | superseded, never rewritten      |
| `work/<slug>/PLAN.md`    | Stable per slug (≤300 lines) | when scope changes               |
| `work/<slug>/HANDOFF.md` | State (≤175 lines)           | every session                    |
| `CHANGELOG.md`           | Historical                   | when publishing or closing       |
| `LOG.md`                 | Historical                   | at the end of each session       |
| `docs/logs/`             | Historical                   | when a session is exported       |
| `archive/`               | Frozen                       | never                            |

## Lifecycle and links

Evergreen documents describe rules, structure or stable decisions. They may link, but only to stable
paths (`README.md`, `docs/README.md`, `plans/`, `guides/`, `adr/`). They do not link to concrete
`work/<slug>/` or `archive/` paths: those live only in this map. When a slug is archived, one row
changes and no stable document breaks.

## Archived work

| Path                            | Slug                   | Closed     |
| ------------------------------- | ---------------------- | ---------- |
| `archive/portfolio-management/` | `portfolio-management` | 2026-12-30 |
| `archive/ci-action-majors/`     | `ci-action-majors`     | 2026-12-31 |

Frozen: read the archived `HANDOFF.md` for the final state, never edit it in place.

## Rules

1. **Nothing new at the root of `docs/`.** Only `README.md`, `PROJECT_CONTEXT.md` and `ROADMAP.md`.
   `adr/` is the single, explicit exception, recorded in `AGENTS.md` §9.
2. **One active slug per session.** Each slug has `PLAN.md` and `HANDOFF.md`; closing it moves it to
   `archive/`, records it in `CHANGELOG.md` and updates this map.
3. **Approved specifications live in `plans/`.** They are not rewritten without authorization.
4. **`archive/` is frozen.** Its internal links are not updated.
5. **ASCII slugs.**
6. **No unnecessary personal data.**
7. **Every document declares its nature.**

## Typical paths

| I want to…                       | Path                                          |
| -------------------------------- | --------------------------------------------- |
| Understand what the project does | `PROJECT_CONTEXT.md`                          |
| Resume active work               | `work/<slug>/HANDOFF.md`                      |
| See future phases                | `ROADMAP.md`                                  |
| Create a new document            | `templates/PLAN.md` or `templates/HANDOFF.md` |
| Understand a design decision     | `adr/`                                        |
| Read the algorithm contract      | `domains/portfolio/rebalancing.md`            |
| See what was done                | `../CHANGELOG.md`                             |
| Read the conversations           | `../LOG.md` and `logs/`                       |

> State and the next action live in the active slug's `HANDOFF.md`. This map only describes what
> exists, when it is read and when it is updated.
