# ADR-0006 — The conversation log as a reviewed artifact

**Status:** accepted
**Date:** 2026-12-29

## Context

The assignment requires sharing the conversations used to produce the solution. The repository is
public. A raw export contains tool calls, internal parts, environment details and context from other
private repositories, so publishing it verbatim would leak information and bury the reasoning in noise.
At the same time, a summary alone could be read as a reconstruction rather than a record.

## Decision

Keep two artifacts: `LOG.md`, a curated chronological record of the meaningful exchanges, and
`docs/logs/`, which holds the real transcript exported with `opencode session export <id>`, converted by
`scripts/export-log.mjs` and reviewed by a human before commit. `LOG.md` states the last session it
covers and never claims completeness beyond it.

The export uses no `--sanitize` flag: on OpenCode v2.7.0 that flag replaces every message with a
redaction marker, which leaves nothing to review. Privacy is enforced by curation, not by the export
tool.

## Alternatives considered

| Alternative                                | Why it was not chosen                                                                                           |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| Only the refined log                       | Clean, but weaker evidence that the conversations were shared                                                   |
| Only the raw export                        | Faithful, but leaks private context and includes pages of tool output                                           |
| Automatic capture with a plugin            | Reliable for future messages, but new infrastructure, a moving part to debug and a privacy risk on every commit |
| Commit the OpenCode database or JSON as-is | Unreadable for a reviewer and outside the documented format                                                     |

## Consequences

- **Easier:** a reviewer can read the reasoning and verify the transcript; the public surface stays
  controlled.
- **Harder:** each session needs an export, a conversion and a review step; the log is not real-time.
- **Constrained from now on:** the log is updated at session close, and the transcript is a manual
  gate, not an automatic commit.

## Rationale

Two artifacts answer the two halves of the requirement: the refined log shows the reasoning, the
sanitized transcript shows the source. Curating is not optional when the repository is public.
