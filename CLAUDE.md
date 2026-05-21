# CLAUDE.md

This file documents the conventions, structure, and development workflows for this repository. It is the primary reference for AI assistants (Claude Code and others) working in this codebase.

---

## Repository Overview

**Repository:** `olayiwolaabdulwarith740-jpg/symmetrical-adventure`

> This repository is newly initialized. Update this section as the project purpose, tech stack, and architecture become established.

---

## Branch Strategy

| Branch | Purpose |
|--------|---------|
| `main` | Production-ready code; protected |
| `claude/<description>-<id>` | AI-generated feature/fix branches |
| `feat/<description>` | Human-authored feature branches |
| `fix/<description>` | Bug fix branches |

- **Never push directly to `main`** — always work through a branch and pull request.
- AI assistants develop on the branch specified in the session instructions (e.g., `claude/add-claude-documentation-kmqGo`).
- Branch names should be lowercase with hyphens.

---

## Development Workflow

### Starting Work

```bash
# Fetch the latest state of the target branch
git fetch origin <branch-name>
git checkout <branch-name>
```

### Making Changes

1. Make focused, single-concern commits.
2. Run tests and linting before committing (see [Verification](#verification) below).
3. Write descriptive commit messages (imperative mood, present tense):
   - `Add user authentication module`
   - `Fix null pointer in payment handler`
   - `Refactor database connection pooling`

### Committing

```bash
git add <specific-files>   # never use git add -A blindly
git commit -m "$(cat <<'EOF'
Short imperative summary (under 72 chars)

Optional longer explanation of WHY (not what).
EOF
)"
```

### Pushing

```bash
git push -u origin <branch-name>
```

Retry up to 4 times with exponential backoff (2 s, 4 s, 8 s, 16 s) on network failure.

---

## Code Conventions

### General

- Prefer editing existing files over creating new ones.
- Do not add features, abstractions, or refactors beyond what the task explicitly requires.
- No speculative error handling — only validate at real system boundaries (user input, external APIs).
- Delete unused code rather than commenting it out or leaving backward-compatibility shims.

### Comments

- Write **no comments by default**.
- Only add a comment when the *why* is non-obvious: a hidden constraint, a subtle invariant, or a workaround for a specific bug.
- Never write what the code does (good names already do that).
- No multi-line comment blocks or docstring novels.

### Security

- Never introduce command injection, XSS, SQL injection, or other OWASP Top 10 vulnerabilities.
- Never commit secrets, credentials, `.env` files, or API keys.
- Only validate/sanitize at system boundaries (external input, third-party APIs).

---

## Project Structure

> Update this section once files and directories are added.

```
symmetrical-adventure/
├── CLAUDE.md          # This file
└── ...                # Add structure here as the project grows
```

---

## Verification

> Populate this section with the actual commands once a tech stack is chosen.

Before committing, run:

```bash
# Example placeholders — replace with real commands
npm test          # or: pytest / go test ./... / cargo test
npm run lint      # or: ruff check . / golangci-lint run
npm run typecheck # or: mypy . / tsc --noEmit
```

All checks must pass before pushing. If a pre-commit hook fails, fix the underlying issue — do not use `--no-verify`.

---

## AI Assistant Guidelines

### What AI assistants should do

- Work exclusively on the branch specified in session instructions.
- Commit and push at the end of every session so work is not lost (this is an ephemeral remote container).
- Keep commits small and focused; prefer multiple clean commits over one large commit.
- Match the existing code style precisely — do not reformat unrelated code.
- For exploratory questions ("how should we approach X?"), respond concisely (2–3 sentences) with a recommendation and the key trade-off before implementing.

### What AI assistants must NOT do

- Push to `main` or any branch other than the one specified in session instructions.
- Create a pull request unless explicitly asked by the user.
- Run destructive git commands (`reset --hard`, `push --force`, `clean -f`, `branch -D`) without explicit user confirmation.
- Skip git hooks (`--no-verify`) or bypass signing.
- Commit `.env` files, credentials, or any file that likely contains secrets.
- Add unnecessary abstractions, helper utilities, or "future-proofing" beyond the stated task.
- Post comments on GitHub issues/PRs unless a reply is genuinely necessary.

### GitHub interactions

Use the `mcp__github__*` MCP tools for all GitHub interactions (viewing PRs, creating PRs, posting comments, checking CI). Do not use the `gh` CLI.

---

## Environment Notes

- Sessions run in an **ephemeral remote container**. The repository is cloned fresh at session start and reclaimed after inactivity.
- **Always commit and push** before the session ends — anything not pushed is lost.
- Outbound network access is governed by the environment's network policy.
- Docs: https://code.claude.com/docs/en/claude-code-on-the-web

---

## Updating This File

Keep CLAUDE.md current as the project evolves:

- Add the tech stack and project purpose once decided.
- Fill in the real test/lint commands under [Verification](#verification).
- Update [Project Structure](#project-structure) when significant directories are added.
- Add any architecture decisions, gotchas, or non-obvious conventions here as they emerge.
