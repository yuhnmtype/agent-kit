# agent-kit

My own agent skills and rules, so work can move between Claude Code, Codex and Antigravity without explaining it again. Full spec: [docs/spec.md](docs/spec.md).

| Item | What it is | Status |
|---|---|---|
| `skills/handoff` | Writes a handoff another agent or person can act on | Not started |
| `skills/skill-scout` | Finds and vets third-party skills, never installs | Not started |
| `templates/` | `AGENTS.md`, `CLAUDE.md`, handoff folder files | Not started |
| Sync | `npx skills` plus a check that the copies match | Not started |

## How to check

```
node --test
node scripts/check.mjs
```

## Credits

- Sync will use the [skills CLI](https://github.com/vercel-labs/skills) by vercel-labs.
- `skill-scout` (not started) will be based on `find-skills` from the same repo (MIT).

## License

[MIT](LICENSE)
