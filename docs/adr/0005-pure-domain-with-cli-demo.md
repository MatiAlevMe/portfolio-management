# ADR-0005 — Pure domain library with a CLI demo

**Status:** accepted
**Date:** 2026-12-29

## Context

The assignment asks for a module, not an application. It must be easy to read, easy to run and easy to
review. A web interface would demonstrate the numbers visually but would multiply the surface: build
tooling, a browser runtime, component tests and a deployment decision. The evaluator also has to run it
in under a minute.

## Decision

Ship a pure TypeScript library with no runtime dependencies and a small CLI (`npm run demo`) that prints
a rebalance table. The domain is exported from `src/index.ts` so a future UI can consume it unchanged.

## Alternatives considered

| Alternative                           | Why it was not chosen                                                                                         |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Web UI with React and Vite in the MVP | Highest visual impact, but hours of work unrelated to the algorithm, and a build step the reviewer must trust |
| Library and tests only                | Cleanest, but the reviewer has to read test output to see the behaviour                                       |
| Notebook or script                    | Fast to write, poor structure and no reusable API                                                             |
| HTTP API                              | Adds a server, ports and error mapping for a computation that is a pure function                              |

## Consequences

- **Easier:** the whole module is testable in milliseconds; the demo runs with one command; a UI can be
  added later without touching the domain.
- **Harder:** the reviewer sees text output instead of a chart; the README must show the output.
- **Constrained from now on:** anything that needs I/O belongs to the caller, not to the library.

## Rationale

The deliverable is judged on the algorithm and the reasoning. A pure library with a demo keeps the diff
small, the gate fast and the domain reusable, which is exactly what the next phase needs.
