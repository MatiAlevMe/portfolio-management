# Changelog

Records published changes or changes ready to publish. It is not a work board: state lives in the
active slug's handoff and history lives here.

## Published — 2026-12-30 · web UI (M4)

### Added

- Local web page under `web/`: React, Vite and Tailwind, seeded with the same 40/60 example as the demo.
  Editable last prices and target weights, and the same summary and trade table as the CLI.
- `@portfolio/domain` alias that resolves the domain from source, so the page and the CLI share one
  implementation. Decision and alternatives in ADR-0007.
- Text-to-domain adapter and model with 18 unit tests: prices into integer cents, percentages into
  basis points without floating point, shares into integers, and a message instead of a crash for
  invalid input.
- Playwright Chromium smoke that boots the production build, asserts the CLI numbers, changes a price
  and checks the recomputed residual.
- CI job that installs Chromium and runs the smoke, and web typechecking in the gate job.

### Changed

- The fast gate now includes `npm run typecheck:web`; the full gate adds `npm run test:e2e`.
- `AGENTS.md`, `PROJECT_CONTEXT.md`, the README and the development guide describe the two
  configurations: NodeNext for the domain, bundler for the browser app.

### Notes

- Vite 8.4.6 resolved the domain's `.js` specifiers to their `.ts` sources through the alias, so the
  `dist/` fallback was not needed.
- The page is not deployed. Publishing it remains a separate gate with explicit authorization.
- CI run `52811623235` on `feat/web-ui`: fast gate and Chromium smoke green. Integrated into `main` with
  a fast-forward merge.

## Published — 2026-12-29

### Added

- Public repository created from the organization's documentation template and adapted to the project.
- `AGENTS.md` rewritten for this repository: the assignment preserved verbatim, stack, commands, gates,
  architecture rules, ADR and `LOG.md` policies, and the documented bootstrap exception to the worktree
  rule.
- Domain library in TypeScript with no runtime dependencies: `Money`, `Stock`, `Position`, `Allocation`,
  `Portfolio`, typed errors and the pure `rebalance` function.
- Rebalancing in two passes: sales size the available cash, then purchases are filled by largest
  underweight until that cash is exhausted, which keeps the residual non-negative.
- 51 tests across seven files: unit tests per module, the algorithm edge cases and two end-to-end
  scenarios.
- `npm run demo`: deterministic CLI output for the 40/60 example.
- Documentation set in English: specification with the verbatim assignment, six ADRs, domain contract,
  development and logging guides, `LOG.md` and a curated session transcript.
- CI workflow running lint, typecheck, format check, tests and build on Node 22.

### Changed

- The template's Spanish templates and module maps were translated; `docs/adr/` was added as the single
  documented exception to the "no new folders under `docs/`" rule.
- Unused optional modules (`requirements/`, `knowledge/`) and the example slug were removed.

### Notes

- The allocation-sum tolerance was set to an exact `10000` basis points instead of ±0.01%, because the
  smallest representable deviation is already one basis point and any tolerance would break the funding
  invariant.
- The conversation export cannot use `--sanitize`: on OpenCode v2.7.0 it redacts every message. The
  transcript is curated by hand instead.
- Published to `origin/main`; CI run `52667173527` on `main`: success.
