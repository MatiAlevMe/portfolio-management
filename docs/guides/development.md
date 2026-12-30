# Development guide

## Requirements

- Node 22 (`.nvmrc`)
- npm

## Install

```bash
npm ci
```

If `package-lock.json` is out of date during development, use `npm install` and commit the lockfile with
the change that required it.

## Commands

| Command                 | What it does                                      |
| ----------------------- | ------------------------------------------------- |
| `npm run lint`          | oxlint over the sources, tests and web app        |
| `npm run typecheck`     | `tsc --noEmit` with the strict Node configuration |
| `npm run typecheck:web` | Typechecks the browser app and the Vite config    |
| `npm test`              | Vitest, single run                                |
| `npm run test:watch`    | Vitest in watch mode                              |
| `npm run test:e2e`      | Playwright Chromium smoke over the built page     |
| `npm run web:dev`       | Vite dev server on http://localhost:5173          |
| `npm run web:build`     | Static build into `web/dist`                      |
| `npm run web:preview`   | Serves `web/dist` on http://127.0.0.1:4173        |
| `npm run format:check`  | Prettier check                                    |
| `npm run format`        | Prettier write                                    |
| `npm run build`         | `tsc -p tsconfig.build.json` into `dist/`         |
| `npm run demo`          | Runs the CLI demo with `tsx`                      |

## Gates

- **Fast gate, every unit:** `npm run lint && npm run typecheck && npm run typecheck:web && npm test`
- **Full gate, before `main`:** the fast gate plus
  `npm run format:check && npm run build && npm run test:e2e`

A failing gate blocks integration and publication. Never bypass it with `--no-verify`, skipped hooks or
equivalent flags. CI runs the fast gate and the browser smoke on every push and pull request.

The smoke needs Chromium once per machine:

```bash
npx playwright install chromium
```

It serves the production build through `webServer`, so a broken alias or bundle fails the test instead
of passing against the dev server.

## Branches and worktrees

- `main` is permanent and the only published branch.
- Each unit of work lives in its own worktree with one branch (`feat/<slug>`, `fix/<slug>`,
  `docs/<slug>` or `chore/<slug>`). The primary tree only integrates and verifies.
- One writer per worktree; parallel agents stay read-only.
- Integrate with `git fetch`, rebase onto `origin/main`, run the full gate, merge fast-forward, then push
  with explicit authorization and remove the worktree and branch.
- **Bootstrap exception:** the foundation commit of a new repository happens on `main` in the primary
  tree, because a worktree requires a repository that already has commits. It happens once and it is
  recorded in the slug handoff.

## Adding a dependency

Justify it in the commit message and, if it changes the architecture, in an ADR. Prefer the standard
library and the existing toolchain. The domain runtime must stay dependency-free; dependencies of the
web app are bundled into its static build and may not be imported from `src/`. A dependency approved for
one unit does not authorize another: ask again.

## Commit style

`type(scope): description`, atomic, in Spanish:

```text
feat(domain): agregar Money en centavos enteros
fix(rebalance): impedir compras sin ventas que las financien
docs(adr): documentar la separacion entre Stock y Position
```

## Before publishing

1. Full gate green.
2. CI green on the branch.
3. Secret scan without findings.
4. `docs/README.md` and links consistent.
5. Explicit authorization for the push.
