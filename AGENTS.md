# Repository Guidelines

## Project Structure & Module Organization
- `.cursor/rules/*.mdc`: Authoritative assistant rules and workflows (primary content).
- `.cursor/commands/*.md`: Operational playbooks/commands used by contributors.
- `README.md`: High‑level pointers and references.
- No application runtime or build artifacts are expected in this repo.

## Build, Test, and Development Commands
- No build system required; edit Markdown/MDC files directly.
- Search quickly across rules: `rg "keyword" .`
- Optional lint: `markdownlint "**/*.md"` (treat `.mdc` as Markdown where possible).
- Validate examples by running shown commands with `--help` when tools aren’t installed.

## Coding Style & Naming Conventions
- Use clear headings (`#`, `##`, `###`) and concise sections.
- File names: kebab‑case for Markdown (`bug-fix.md`, `commit.md`); keep `.mdc` as given.
- Keep code blocks copy‑pastable; specify language (e.g., `bash`).
- English first for headings; Japanese notes welcome where they add clarity.
- Wrap long lines (~100 chars), avoid trailing whitespace, UTF‑8 encoding.

## Testing Guidelines
- Sanity‑check command snippets: confirm they execute or show helpful `--help` output.
- For documented tools (e.g., `similarity-ts`), include minimal repro commands and expected outcomes.
- If a change alters contributor flow, add a brief “How to verify” note in the PR description.

## Commit & Pull Request Guidelines
- Commit format (adapted from `.cursor/commands/commit.md`):
  - Title: `:emoji: type(scope): summary` (≤72 chars)
  - Types: `fix|feat|docs|style|refactor|perf|test|chore`
  - Scopes: `rules|commands|docs|infra`
  - Example: `✨ feat(rules): add adaptive process guide`
- Group commits by intent; don’t mix unrelated changes.
- PRs: clear description, linked issues (if any), before/after snippets or screenshots when relevant, focused diffs.

## Security & Configuration Tips
- Do not commit secrets or tokens; keep examples non‑sensitive.
- In this repository, `.cursor/**` is the product: commit rule and command files.
- Prefer relative path references to files (e.g., `.cursor/rules/general.mdc`).
