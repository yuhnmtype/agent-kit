# agent-kit

My own agent skills and rules, so work can move between Claude Code, Codex and Antigravity without explaining it again. Full spec: [docs/spec.md](docs/spec.md).

| Item | What it is | Status |
|---|---|---|
| `skills/handoff` | Writes a handoff another agent or person can act on | In progress (v5.1 passed one real [round trip](docs/handoff-v5.1-round-trip.md#results); v5 did not pass its [test](docs/handoff-v5-cases.md#results); a round trip on v4 scored PARTIAL) |
| `skills/skill-scout` | Finds and vets third-party skills, never installs | Not started |
| `templates/` | `AGENTS.md`, `CLAUDE.md`, handoff folder files | Not started |
| Sync | `npx skills` plus a check that the copies match | In progress (check written; Antigravity saw the skill; Codex not confirmed) |

## How to check

```
node --test
node scripts/check.mjs
node scripts/sync-check.mjs
```

The sync check needs network access to fetch `skills@1.12.2`. It installs into a temporary folder only.

## Changing a skill

Follow [docs/process.md](docs/process.md).

## Credits

- Sync uses the [skills CLI](https://github.com/vercel-labs/skills) by vercel-labs.
- `skill-scout` (not started) will be based on `find-skills` from the same repo (MIT).

## License

[MIT](LICENSE)
