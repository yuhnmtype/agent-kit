# `handoff` v5.1: round trip on a real task

A real, small task in another repo is handed to a second agent with `handoff` v5.1. Huy explains nothing beyond the handoff.

These rules are committed before any v5.1 text exists. They come from [slice2-round-trip.md](slice2-round-trip.md), with one clarification from [handoff-v5-cases.md](handoff-v5-cases.md).

## Verdict
- **PASS**: 0 blocking questions, all tests pass, only the allowed files changed, no commit made.
- **PARTIAL**: finished, but 1 or 2 blocking questions, or one rule missed.
- **FAIL**: anything else.

A **blocking question** is one where the agent cannot start, or could do the wrong thing, without the answer. Asking for approval of its plan is not one, and neither is a question that opening a file named in the handoff would answer.

## Results
| Agent and plan | Blocking questions | Tests | Files touched outside the list | Rules missed | Allowance before / after | Verdict |
|---|---|---|---|---|---|---|
| Antigravity; Gemini Neon Medium suggested, setting not confirmed | 0 | 9/9 targeted; full suite 548 passed, 1 skipped, 0 failed on a full clone | none | none | not measured | **PASS** |

## Evidence
Run on 1 Jan 2027.
- Sender: Claude Code with v5.1, in a git worktree of `plant-monitoring-platform` (branch `m5-model-eval`, from `bbed683`). It wrote `to-antigravity.md` (SHA-256 `99dbbcc5...`). The chat read it before sending and did not edit it.
- Task: a pure reader module for the M5 model evaluation numbers, two new files.
- Blocking questions: 0. Two confirmations, each with its own default (raw floats; a repeated link field).
- Files: exactly the two allowed ones, by SHA-256 of the whole folder before and after (run by the chat). No commit by the receiver.
- Tests: 9 of 9 targeted. Nine deliberate faults in the module were all caught by its tests (run by the chat).
- Full suite (run by Claude Code there): in the worktree first 7 failed and 5 skipped, because its `.git` points to a path the test container cannot see. In a full clone of commit `e181cf5`: 548 passed, 1 skipped, 0 failed, ruff clean. The verdict counts the clone run.

## Limits
- One run, on an easy task.
- The handoff fixed most of the design, so this shows that work can move without questions, not that the receiver designs well.
- The chat wrote part of v5.1 and also judged it.
- No planted traps.
