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
| | | | | | | |
