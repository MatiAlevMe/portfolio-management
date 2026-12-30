# logs/ — session transcripts

Sanitized transcripts of the conversations that produced this repository, required by the assignment.

- One file per session: `YYYY-MM-DD-session-<n>.md`.
- Generated from `opencode session export <id>` (not `--sanitize`, which redacts every message),
  converted by `scripts/export-log.mjs` and reviewed by a human before commit.
- Raw exports (`*.raw.json`) are ignored by Git.
- A transcript never replaces `LOG.md`; it is the evidence behind it.
- Private context from other repositories is removed before commit.

Procedure: [`guides/logging.md`](../guides/logging.md).
