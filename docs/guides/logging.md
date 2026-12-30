# Logging guide

The assignment requires sharing the conversations that produced the solution. This repository keeps two
artifacts, described in [ADR-0006](../adr/0006-conversation-log-as-reviewed-artifact.md):

| Artifact                          | Purpose                                                  | Nature     |
| --------------------------------- | -------------------------------------------------------- | ---------- |
| `LOG.md`                          | Curated chronological record of the meaningful exchanges | Historical |
| `docs/logs/<date>-session-<n>.md` | Sanitized transcript of a real session                   | Historical |

## 1. Export the session

```bash
opencode session list --format json
opencode session export <session-id> > docs/logs/<date>-session-<n>.raw.json
```

Do **not** use `--sanitize`: on OpenCode v2.7.0 it replaces every message with a redaction marker, which
leaves nothing to review. The raw export is ignored by Git (`docs/logs/*.raw.json`) and never committed;
it contains tool output and machine paths.

## 2. Convert to Markdown

```bash
node scripts/export-log.mjs docs/logs/<date>-session-<n>.raw.json > docs/logs/<date>-session-<n>.md
```

The converter keeps user and assistant text, drops tool calls and internal parts, and writes one
section per message with its role and timestamp.

## 3. Review before committing

Read the generated file and remove anything that:

- names another private repository, employer, client or person;
- contains local paths, tokens, keys or environment values;
- narrates work unrelated to this repository.

Curating is mandatory: the repository is public and Git keeps history.

## 4. Update `LOG.md`

- One entry per meaningful exchange, in English, chronological.
- Distinguish confirmed decisions from suggestions and open questions.
- Never fabricate an answer or promote an unanswered question to a decision.
- Update the coverage line at the top: `Covers sessions up to <date> (session <n>)`.

## 5. Close the session

Update `LOG.md`, then the slug handoff. `LOG.md` never claims completeness beyond its coverage line.
