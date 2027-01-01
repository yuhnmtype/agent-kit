---
name: "handoff"
description: "Use when the user asks to hand off, delegate or continue work: turns a chat's decisions and plan into a HANDOFF.md and a paste-ready prompt for Claude Code, Codex, Antigravity, a new chat or a person."
---

# Handoff

The receiver has none of this conversation, so the handoff must stand on its own.

## Before writing
1. Identify the receiver: Claude Code, Codex, Antigravity, a new chat or a person. If the receiver, goal or definition of done is unclear, ask, offering 2-3 options with reasons and a recommendation.
2. For an agent, open the rules file it will read in the target repo: `CLAUDE.md` for Claude Code, `AGENTS.md` for Codex or Antigravity. If that file is missing, say which file to read instead. If you cannot check, write unknown.
3. Compare every limit in your handoff with those rules. For each conflict write: "Overrides <rule> in <file>, for this task only".

Suggest a handoff when a stage ends or before a long chat is compacted.

## The file
Write HANDOFF.md. If the repo has `.handoff/` or `.claude/handoff/` (prefer `.handoff/`), write there instead: `to-<receiver>.md` while your own `next.md` task is unfinished, otherwise `next.md`. Move any file you would overwrite to `archive/YYYY-MM-DD-HHMM.md`. Append to `LOG.md` one line: date and time, who, what changed, what comes next.

Start with the date, time and time zone of writing, plus "Re-check every dated item before acting; dates may have passed." Then, if any section below is empty, one line "None: <section names>"; give those no heading. Keep this order:

1. **Time-sensitive**: every deadline, appointment or dated item, with exact date and time zone. Mark those already past.
2. **Goal**: one or two sentences, including why.
3. **Current state**: what exists and what is finished, with paths, branch, links and evidence. Tag every fact run, read or inferred, with the date.
4. **Decisions**, each with its reason, in two lists: "Confirmed by the user" and "Chosen by the sender, may be challenged". Add rejected options not to retry. A suggestion is never a confirmed decision. An unconfirmed point you have a preference on, cheap to undo if wrong, is your choice: list it here and let the work go on.
5. **Tasks**: small ordered steps, each ending "Done when: ...", including how to verify.
6. **Constraints and overrides**: stack, style, what not to touch, and the override lines.
7. **Known pitfalls**: errors already hit, what not to retry, and tests that may fail in a sandbox.
8. **Open questions**: only what the user alone can settle. Ask the user before handing over and list what is still unanswered. The receiver must not decide these.
9. **Replies**: what the first reply must contain, and what the final report must contain (changes, check results, what is open).

A receiver shares a project if it can open the same rules file. Then point to that file for anything it already says, and write only what is new, easy to miss or overridden.

## Paste-ready prompt
Put it in one code block in your reply to the user, not in the file. Use the real file path.

- **Claude Code, Codex or Antigravity**: read the handoff and its rules file, restate the plan, add what Replies asks for, and wait for approval before editing. If it may not have the file, include the full handoff.
- **New chat**: include the full handoff.
- **Person**: a short, plain message with the goal, their tasks, deadline and questions, plus the handoff.

## Rules
- Every line must change what the receiver does. Point to files and sources of truth instead of copying them.
- Name everything in full: who, which file or link, which sentence. Never write "the doc" or a first name alone.
- Say what the receiver needs access to, and what to ask the user for if it lacks it.
- Never include passwords, API keys, tokens or personal data the receiver does not need.
- Do not invent paths, results or deadlines. Write "unknown".
- Give every item in Current state and Tasks a status: done, not done or unknown.
- Write the handoff and code comments in English. The receiver replies in the language its rules file asks for; you, the sender, explain it to the user in the language your own rules file asks for, or else the user's own.

## Final check
Could a receiver who never saw this chat start without asking what was meant? If not, fix the gap or ask the user. Is every past or near date marked as such? If not, mark it.
