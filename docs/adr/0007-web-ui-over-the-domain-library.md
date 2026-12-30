# ADR-0007 — Web UI over the same domain library

**Status:** accepted
**Date:** 2026-12-30

## Context

[ADR-0005](0005-pure-domain-with-cli-demo.md) shipped the MVP as a pure library with a CLI demo and
deliberately deferred the web interface. The application was submitted, so the constraint that forced the
CLI-only delivery no longer applies, and the roadmap's Phase 3 asks for a page where a reviewer can edit
prices, see the weights and read the recommendation.

Three forces shape the decision. The domain must stay pure and reusable, because that purity is the part
the exercise is judged on. The repository is public and the full gate must stay fast enough to run on
every unit. And deployment is a separate gate: nothing is published to a host without explicit
authorization.

The question the decision has to answer is mechanical but consequential: how does a browser application
consume a NodeNext TypeScript library whose relative imports carry `.js` extensions?

## Decision

Add a single-page web application under `web/`, inside the same npm package, that imports the domain
through the alias `@portfolio/domain` resolved to `src/index.ts` and rendered by React, Vite and
Tailwind. The library keeps its zero-runtime-dependency surface: the UI toolchain is bundled into a
static build and `src/` never imports it.

## Alternatives considered

| Alternative                                             | Why it was not chosen                                                                                                                                    |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Consume the compiled `dist/`                            | Proves the public API exactly, but requires a build before dev, typecheck and e2e, and leaves a stale `dist/` to explain when the UI shows old numbers   |
| Restructure into npm workspaces (`packages/` + `apps/`) | Cleanest long term, but moves files of an already published repository, multiplies scripts, CI and documentation changes for a single consumer           |
| Separate repository for the UI                          | Keeps the take-home small, but splits the reasoning, duplicates the alias and the synthetic fixtures, and makes number parity a cross-repository problem |
| No UI                                                   | Already rejected in ADR-0005 for the MVP, and the roadmap keeps it as a committed phase after submission                                                 |

## Consequences

- **Easier:** the reviewer sees the same numbers the CLI prints, with editable prices; HMR gives immediate
  feedback; one lockfile, one `npm ci` and one test runner.
- **Harder:** the root `package.json` now mixes a dependency-free library with a bundled application; the
  TypeScript configuration must exist twice, once for Node and once for the browser; CI needs a browser
  download for the smoke test.
- **Constrained from now on:** `src/` cannot import from `web/` or from any UI dependency; the domain stays
  pure, and the UI adapter is the only place that converts text inputs into domain types.

If Vite cannot resolve the library's `.js` specifiers to their `.ts` sources, the fallback is to import
the built `dist/` output. That changes this decision and requires a new ADR; it is not applied silently.

## Rationale

The alias is the smallest change that satisfies three things at once: one copy of the algorithm, no build
step in the development loop, and a reviewer able to trace a number from the input field to
`rebalance()`. The cost is confined to tooling configuration; the domain, its tests and its public API
stay exactly as they were.
