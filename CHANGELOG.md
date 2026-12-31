# Changelog

Versions: patch = wording, minor = new behaviour, major = the output format changes.

## Unreleased

- Scaffold and structure check (`scripts/check.mjs`).
- `handoff` v3 imported unchanged.
- `handoff` v4: Known pitfalls section, Codex and Antigravity as receivers, one-word empty sections, optional file mode, Verify may point to "Done when", suggest a handoff before compaction.
- Sync check (`scripts/sync-check.mjs`) and change process.
- Structure check (`scripts/check.mjs`) now rejects `file:` links in `SKILL.md` (case-insensitive).
