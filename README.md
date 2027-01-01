# agent-kit

Skills that let one AI coding agent hand work to another, so the user does not have to explain it again. Tested from Claude Code to Antigravity (Gemini).

## The problem
When an agent runs out of allowance or context, the next one starts from zero. It asks what was already decided, or it guesses. The `handoff` skill writes one file that holds the goal, the current state with evidence, the decisions and who made them, the tasks, and which project rules are overridden.

## How it was tested
The pass rules were committed before the results existed. The main measure is the number of **blocking questions**: questions without whose answer the receiving agent cannot start, or could do the wrong thing.

| Version | Test | Result |
|---|---|---|
| v4 | [A real task in this repo](docs/slice2-round-trip.md) | PARTIAL: 1 blocking question |
| v5 | [Two written cases with 15 planted traps](docs/handoff-v5-cases.md#results), v4 against v5 | **Not a pass**: 15 of 15 traps (v4: 11), but 2 blocking questions (v4: 3) |
| v5.1 | [A real task in another repo](docs/handoff-v5.1-round-trip.md#results) | **PASS**: 0 blocking questions, the target repo's tests 548 passed, 1 skipped, on a full clone |

One of the two v5 cases was hidden from the agent that wrote v5: only its SHA-256 was committed first. v5 was not tuned and re-run on the same cases; the fix went into v5.1 and was tested on a new task.

**Limits:** one run per test, small tasks, and the v5.1 handoff fixed most of the design. This shows that work can move without questions, not that the receiving agent designs well. The v5.1 task had no planted traps, and Claude both helped write v5.1 and judged the result.

## Use it
```
npx skills@1.12.2 add yuhnmtype/agent-kit -s handoff
```

Then ask your agent to hand the work off, for example: "hand this off to Antigravity".

## Check it
```
node --test
node scripts/check.mjs
node scripts/sync-check.mjs
```

Plain Node, no dependencies. The sync check needs network access and installs into a temporary folder only. Changes follow [docs/process.md](docs/process.md); open issues are in [docs/backlog.md](docs/backlog.md).

## Roadmap
- `templates/`: one rules file that several agents read.
- `skill-scout`: finds and vets third-party skills, never installs them. It will be based on `find-skills` from [vercel-labs/skills](https://github.com/vercel-labs/skills) (MIT).

## How it was built
I set the goals, chose between the options and approved every commit. Claude helped plan, wrote the hidden test case and reviewed. Claude Code wrote most of the code and text, and Gemini in Antigravity did the two handed-over tasks. Sync uses the [skills CLI](https://github.com/vercel-labs/skills) by vercel-labs.

## License
[MIT](LICENSE)
