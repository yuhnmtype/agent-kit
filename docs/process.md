# Change process

Every change to a skill follows these steps:

1. **Issue**: what went wrong, with an example. Use the "Skill bug" template.
2. **Failing case**: add it, and see it fail, before editing the skill. Expected results are committed before the text they test.
3. **Fix**.
4. **All checks**: `node --test`, `node scripts/check.mjs`, `node scripts/sync-check.mjs`.
5. **CHANGELOG** line.
6. **Version tag**.
7. **Sync again** with `npx skills add`. `skills update` does not see edits in a local folder.

A weakness found after seeing test results is fixed in a labelled next version and checked on new cases.

Versions: patch = wording, minor = new behaviour, major = the output format changes.

The claude.ai copy of `handoff` is separate from this repo. After each tag, make the same edits there.
