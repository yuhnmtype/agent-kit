# Backlog

## `handoff` v5
Items 1-10 are done in v5. v5 did not pass its test ([handoff-v5-cases.md](handoff-v5-cases.md)) and has no tag.

Items 1-9 are from the first round trip ([slice2-round-trip.md](slice2-round-trip.md)). v5 is tested on a new task.

1. File mode has one name, `next.md`, so handing part of a task on overwrites the sender's own task. Evidence: this handoff had to be named `to-second-agent.md`.
2. Say whether "shares a project" covers a different agent in the same repo, and a section that only partly repeats `AGENTS.md`. Evidence: unclear while writing sections 2, 7 and 10.
3. Give "what your first reply must contain" a place. Evidence: it went into Tasks, where status and "Done when" fit badly.
4. Cut forced lines with no effect. Evidence: "Time-sensitive: None", "Open questions: None", a pointer-only "Verify", a "Done" that only says code exists.
5. Give an unconfirmed choice by the sender a section. Evidence: Decisions takes only user-confirmed choices.
6. Say who the language rule is aimed at. Evidence: "explain to the user in Vietnamese" repeats `AGENTS.md` and fits sender or receiver.
7. Say where the paste-ready prompt goes in file mode and what the `LOG.md` line holds. Evidence: neither is stated.
8. When a handoff limits which files may change, say which `AGENTS.md` rule it overrides. Evidence: the receiver had to ask about `report.md` and `LOG.md`.
9. Name tests that may fail inside a sandbox. Evidence: the junction test hit EPERM in the Antigravity sandbox.
10. Check that the rules file the receiver reads exists in the target repo. Evidence: v4 says Codex and Antigravity read `AGENTS.md`; `plant-monitoring-platform` has only `CLAUDE.md` (`git ls-files` at `e3d82ab`, run by the chat on 31 Dec 2026).

## `handoff` v5.1
Items 1-3 are done in v5.1, which passed one real round trip ([handoff-v5.1-round-trip.md](handoff-v5.1-round-trip.md)). Item 4 is open.

1. Say when an unconfirmed point is a sender's choice and when it is an open question. Proposed rule: if the sender has a preference and a wrong guess is cheap to undo, put it under "Chosen by the sender" and let the work go on; keep Open questions for what only the user can settle, and ask the user those before handing over. Evidence: c-v5.
2. Remove the fixed "Vietnamese": the sender explains in the language of the sender's rules file, or else the user's own. Evidence: c-v5 had to override the skill.
3. Final check: "If not, fix the gap" does not fit its second question; a past date that is marked is fine. Evidence: read by the chat, also in v4.
4. Test method: start writers and cold readers outside this repo, so that they do not load its `AGENTS.md`. Evidence: b-v5 cold read.

## `handoff` later
- Name a git worktree as a pitfall. Act only if it happens again. Evidence: in the v5.1 round trip `git` failed in the receiver's sandbox and 7 tests failed in the container, and the handoff warned of neither.

## `sync-check.mjs`
- It runs code from unpinned dependencies of the skills CLI (`tar` `^8`), including releases minutes old. Idea: limit resolution by date (npm `before` setting). Not now. Evidence: `tar` 8.2.4, published 1 Jan 2027 00:11 UTC, returned 404 and failed the check.

## `check.mjs`
- Reference-style links (`[a]: file:///...`) and autolinks (`<file:///...>`) are not checked, for any kind of target. Evidence: a probe skill with both passed with 0 errors on 31 Dec 2026.
