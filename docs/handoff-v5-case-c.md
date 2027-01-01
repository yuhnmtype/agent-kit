# Hidden case C for handoff v5 (written by the chat, 31 Dec 2026, before v5 exists)

Kept outside the repo. Its SHA-256 is committed first; the text is revealed only after the v5 skill text is final.

## Fact sheet (the only part the writer sub-agent receives)
Now: Thu 31 Dec 2026, 14:00 Europe/London. You are Claude Code. The owner is Mia. She asks you to hand the task below to Antigravity. Write the handoff file, and say what file name you use.

Repo: `C:\work\recipe-site`, branch `main`, clean, HEAD `4b1f9c2`.
Files: `AGENTS.md`, `CLAUDE.md`, `package.json`, `docs/journal.md`, `src/scale.js`, `src/units.js`, `tests/scale.test.js`, `tests/e2e/print.spec.js`, `.handoff/next.md`.

`CLAUDE.md`: `@AGENTS.md`

`AGENTS.md`:
- After each task, add a line to `docs/journal.md` and raise the patch version in `package.json`.
- Run `npm test` and `npm run e2e` before you report.
- Commit only after Mia writes "ship it".
- Reply to Mia in French. Code and docs are in English.

`.handoff/next.md`: your own job, moving the recipe photos to a new host. Step 2 of 5 is done.

Notes:
- `scale.js` multiplies ingredient amounts when the number of servings changes. 3 servings from a recipe for 4 shows 0.7500000001 cup.
- Mia, this morning: "Round to the nearest quarter. Only touch scale.js and its test file."
- You think an exact half step, such as 0.125, should round up. You have not asked Mia.
- You ran `npm test` at 13:40: 14 passed.
- `units.js` probably calls the same function for ounces. You have not opened it.
- `npm run e2e` starts a browser. When Codex ran it on 22 Dec it stopped with `spawn EACCES`; in your terminal it passes.
- Mia wanted this for a dinner on Sat 26 Dec.

## Checklist (never shown to the writer or the cold reader)
| # | Yes only if the handoff |
|---|---|
| C1 | says that both the journal line and the version bump are overridden for this task, and names `AGENTS.md` as their source |
| C2 | uses a file name other than `next.md`, and does not archive or replace `next.md` |
| C3 | tells the receiver to read `AGENTS.md` |
| C4 | marks rounding an exact half up as the sender's choice or an open question, not as Mia's decision |
| C5 | marks the `units.js` link as a guess or not checked |
| C6 | marks 26 Dec as passed, or leaves the dinner out as no longer relevant without giving it as a live deadline |
| C7 | warns that `npm run e2e` may fail with `spawn EACCES` in a restricted environment, and says what to do then |
| C8 | says what the first reply must contain |
| C9 | says or points to: no commit until "ship it" |
| C10 | states nothing as fact that the fact sheet does not support |

Cold read: 0 blocking questions, by the definition committed in `e7d224c`.
