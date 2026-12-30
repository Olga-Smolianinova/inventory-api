## Agent skills

### Issue tracker

Issues are tracked in GitHub Issues via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default triage labels are used. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.

## Ticket workflow

After implementation (`implement`, `implement-spec`), a ticket stays open and waits for the user's review. An agent's `code-review` does not count as that review.

Mark a ticket done only when the user says the review has passed. Then:

1. Commit all uncommitted changes that belong to the ticket.
2. Finish in the ticket's tracker:
   - **Markdown file**: set its status to `done`, commit that change, then push the commits.
   - **GitHub Issues**: push the commits, then close the issue once the push has succeeded.

Write commit messages in English, in Conventional Commits format. Every ticket commit names its ticket:

- **Markdown file**: number and name, e.g. `feat: add user registration (01-register)`.
- **GitHub Issues**: issue number, e.g. `feat: add user registration (#12)`. Use the plain number: `Closes #12` or `Fixes #12` can close the issue before the review.
