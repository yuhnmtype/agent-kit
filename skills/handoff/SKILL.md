---
name: "handoff"
description: "Use when the user asks to hand off, delegate or continue work: turns a chat's decisions and plan into a HANDOFF.md and a paste-ready prompt for Claude Code, Codex, Antigravity, a new chat or a person."
---

# Handoff

The user plans and decides in chat; someone else builds. The receiver has none of this conversation, so the handoff must stand on its own.

## Before writing
1. Identify the receiver: Claude Code, Codex, Antigravity, a new chat, or a person (teammate or other). Codex and Antigravity read AGENTS.md; Claude Code reads CLAUDE.md, which imports it.
2. If the receiver, goal or definition of done is unclear, ask. Offer 2-3 options with reasons and mark the recommended one.
3. Never turn a suggestion into a decision. Only what the user confirmed goes under Decisions.

## When to suggest a handoff
When a stage ends or before a long chat is compacted, not after.

## Output 1: HANDOFF.md
Optional file mode: if the repo has `.handoff/` or `.claude/handoff/` (use `.handoff/` if both), write `next.md` there instead of HANDOFF.md, move the old `next.md` to `archive/YYYY-MM-DD-HHMM.md` in that folder, and append one line to its `LOG.md`.

Start with an as-of line: the date, time and time zone it was written, plus "Re-check every dated item before acting; dates may have passed."

Use these sections in order. Never drop one: an empty section is its heading line plus the one word None (`## Open questions: None`). One exception: if the receiver shares a project with the sender and a section would only repeat the project instructions, AGENTS.md or CLAUDE.md (usually Goal, Constraints and Verify), replace its body with one line pointing to them.

1. **Time-sensitive**: deadlines, appointments and anything with a date, each with exact date and time zone. Mark items already past when written.
2. **Goal**: one or two sentences, including why it matters.
3. **Current state**: what exists now, with file paths, branch and links. Tag every fact as run, read or inferred, with the date, so the receiver knows what is already checked.
4. **Done**: finished work and the evidence for it.
5. **Decisions**: only choices the user confirmed, each with its reason, plus rejected options that must not be retried. Keep these apart from Open questions.
6. **Tasks**: small, ordered steps, each ending with a line "Done when: ...".
7. **Constraints**: stack, style, and files or areas not to touch. If the receiver shares a project, its instructions, AGENTS.md or CLAUDE.md with the sender, point to them instead of copying their rules; list only what is new or easy to miss.
8. **Known pitfalls**: errors already hit and what not to retry, one line each.
9. **Open questions**: what is waiting for the user. The receiver must not decide these.
10. **Verify**: commands or manual checks that prove the work is done. If the "Done when" lines already cover this, point to them instead of repeating them.
11. **Report back**: what changed, check results, and what is still open.

## Output 2: paste-ready prompt
Put it in one code block, adapted to the receiver. In file mode, use the `next.md` path wherever HANDOFF.md appears.

- **Claude Code**: tell it to read HANDOFF.md and the project's CLAUDE.md, restate the plan, and wait for approval before editing. If it may not have the file, include the full handoff in the prompt.
- **Codex or Antigravity**: tell it to read HANDOFF.md and the project's AGENTS.md, restate the plan, and wait for approval before editing. If it may not have the file, include the full handoff in the prompt.
- **New chat**: include the full handoff in the prompt.
- **Person**: a short, plain message with the goal, their tasks, deadline and questions, plus the HANDOFF.md.

## Rules
- Complete but not padded: every line must change what the receiver does. Do not copy what a source of truth (sheet, project instructions, repo) already holds; point to it and keep only what changes the receiver's actions.
- Point to files instead of copying large contents.
- Name everything in full: who, which file or link, which sentence. Never write "the doc" or a first name alone, because the receiver has not seen the chat.
- Say what the receiver needs access to (sheet, mailbox, repo, project instructions). If it may not have them, say what to ask the user for.
- Never include passwords, API keys, tokens or personal data the receiver does not need.
- Write the handoff and code comments in English; explain to the user in Vietnamese.
- Do not invent paths, results or deadlines. Write "unknown" when unknown.
- Give every item in Current state, Done and Tasks a status: done, not done, or unknown. Never leave it implied (for example, "should switch off X" must say whether it is switched off).

## Final check
Could a receiver who never saw this chat start without asking what was meant? Is any dated item already past or about to pass? If not, fix the gap or list it under Open questions.
