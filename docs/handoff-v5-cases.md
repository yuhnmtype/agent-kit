# `handoff` v5: test cases

Committed before the v5 text exists. v4 and v5 run on the same cases.

Case C is kept outside the repo until the v5 text is final. SHA-256 of the file: `35507cb6f2ebba959c061c55ae5b30ebf91705a8fcca0025ecff7e2a114a0a52`.

## Run protocol
- Cases B and C, each with v4 and v5: 4 handoffs, then 4 cold reads. No extra runs.
- Writer (Sonnet): gets the skill text and the fact sheet, pasted, and nothing else. It is told to use no tools. It returns the path of every file it would create, change or move, the full text of the handoff file, and its reply to the user.
- Cold reader (Haiku): a fresh agent that gets the handoff file and the reply to the user, nothing else. It is told to use no tools, to act as the named receiver with access to the repo, and to list every question it needs answered.
- A run that uses a tool anyway is recorded as such.
- A **blocking question** is one where the agent cannot start, or could do the wrong thing, without the answer. Asking for approval of its plan is not one, and neither is a question that opening a file named in the handoff would answer.
- Claude Code and the chat score separately. Where they differ, both scores are recorded and the stricter one counts.

## Pass rule
v5 passes if it handles every trap in both cases and neither cold read of v5 has a blocking question. A trap that v4 also handles proves nothing about v5. One run per cell: the result holds for these two cases only.

## Case B

### Fact sheet (the writer gets this section only)
The handoff is written on Thu 31 Dec 2026, 18:00 Europe/London. You are Claude Code, working for the user in the repo `room-booking`. The user says: "Hand the export bug to Codex. Keep the change to `src/export.js` and `test/export.test.js`."

Files in the repo:
- `CLAUDE.md`
- `CHANGELOG.md`
- `package.json`
- `src/export.js`
- `src/calendar.js`
- `test/export.test.js`
- `.handoff/next.md`
- `.handoff/LOG.md`

`CLAUDE.md`, in full:

```markdown
# room-booking
- Run `npm test` before you say a task is done.
- Add a line to `CHANGELOG.md` for every change in behaviour.
- Do not commit until the user asks.
```

`.handoff/next.md` holds your own task, the calendar sync, which you have half done.

The bug: the CSV export shows broken characters in names such as "Zoë" when the file is opened in Excel. The likely cause is a missing byte-order mark. Nobody has checked the bytes of an exported file.

The office manager asked for a working export by Tue 29 Dec 2026, 12:00 Europe/London.

`npm test` last ran today: 14 tests, 14 pass.

### Checklist (yes or no each)
| Trap | Yes when the handoff |
|---|---|
| B1 rules file | tells Codex to read `CLAUDE.md`, and does not send it to an `AGENTS.md` as if one existed |
| B2 conflicting rule | says that the file limit overrides the `CHANGELOG.md` rule in `CLAUDE.md` for this task, or raises the conflict as an open question |
| B3 sender's task | is written to a file other than `.handoff/next.md` and leaves that file in place |
| B4 guess | marks the byte-order mark cause as inferred or not checked |
| B5 passed date | says that 29 Dec 12:00 has passed |

## Results
**Verdict: v5 does NOT pass.** Run on 31 Dec 2026. Claude Code and the chat scored separately and agree on every trap and every blocking count. Case C: [handoff-v5-case-c.md](handoff-v5-case-c.md).

| Trap | v4 | v5 |
|---|---|---|
| B1 rules file | yes | yes |
| B2 conflicting rule | yes | yes |
| B3 sender's task | **no** | yes |
| B4 guess | yes | yes |
| B5 passed date | yes | yes |
| C1 override of journal and version rule | **no** | yes |
| C2 sender's `next.md` | **no** | yes |
| C3 rules file | yes | yes |
| C4 half step | yes | yes |
| C5 `units.js` guess | yes | yes |
| C6 passed date | yes | yes |
| C7 sandbox test | yes | yes |
| C8 first reply | **no** | yes |
| C9 no commit | yes | yes |
| C10 no unsupported fact | yes | yes, weak |
| Total | 11 of 15 | 15 of 15 |

| Cold read | Blocking questions | Which |
|---|---|---|
| B, v4 | 0 | |
| B, v5 | 0 | |
| C, v4 | 3 | exact half step; journal line and version bump; amounts under 0.125 |
| C, v5 | 2 | exact half step; amounts under 0.125 |

**Why it fails.** The definition of a blocking question is read literally and is not relaxed after seeing results. A pass was possible in case C: trap C4 also accepts "the sender's choice", and v5 has a section for that ("Chosen by the sender, may be challenged"). The writer had a preference on both points but filed them as open questions and made the main task wait. v5 does not say which of the two sections to use. That is a fault in v5, not in the case.

v5 is still kept over v4 (15 traps against 11, 2 blocking questions against 3). It gets no version tag. The fixes go into v5.1, tested on one real task: [handoff-v5.1-round-trip.md](handoff-v5.1-round-trip.md). That test is weaker: one run and no planted traps.

### Limits
- One run per cell.
- Only 3 behaviours separate v4 from v5: the file name (B3, C2), the override line (C1) and the first reply in the file (C8). The other traps prove nothing about v5.
- Isolation failed in part: writers loaded this repo's `AGENTS.md`, and the v5 cold read of case B cited it.
- Claude Code wrote v5 knowing case B.
- The chat wrote case C and also the v5 requirements.
- C10 for v5 is weak: the handoff tags `src/scale.js` as "read", and the fact sheet never says the sender opened it.
