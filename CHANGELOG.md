# Changelog

Versions: patch = wording, minor = new behaviour, major = the output format changes.

## Unreleased

- Scaffold and structure check (`scripts/check.mjs`).
- `handoff` v3 imported unchanged.
- `handoff` v4: Known pitfalls section, Codex and Antigravity as receivers, one-word empty sections, optional file mode, Verify may point to "Done when", suggest a handoff before compaction.
- Sync check (`scripts/sync-check.mjs`) and change process.
- Structure check (`scripts/check.mjs`) now rejects `file:` links in `SKILL.md` (case-insensitive).
- `handoff` v5: checks the rules file the receiver reads and states overrides, writes `to-<receiver>.md` while the sender's `next.md` is in use, nine sections with a Replies section. Did not pass its test ([results](docs/handoff-v5-cases.md#results)), not tagged.
- `handoff` v5.1: says when an unconfirmed point is the sender's choice and when it is an open question, explains to the user in the rules file's language, clearer final check. Passed one real round trip ([results](docs/handoff-v5.1-round-trip.md#results)).
