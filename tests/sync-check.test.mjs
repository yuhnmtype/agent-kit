import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { compare } from '../scripts/lib/sync.mjs';

// Offline: builds the installed layout by hand.
test('compare reports changed, missing and extra files', () => {
  const root = mkdtempSync(join(tmpdir(), 'sync-test-'));
  const put = (path, content) => {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), content);
  };
  const copies = ['project/.claude/skills/demo', 'project/.agents/skills/demo'];
  try {
    for (const dir of ['repo/skills/demo', ...copies]) {
      put(`${dir}/SKILL.md`, 'same');
      put(`${dir}/references/a.md`, 'same');
    }
    const run = () => compare(join(root, 'repo'), join(root, 'project'));
    assert.deepEqual(run(), []);

    put(`${copies[0]}/SKILL.md`, 'changed');
    rmSync(join(root, copies[1], 'references/a.md'));
    put(`${copies[1]}/extra.md`, 'x');
    assert.deepEqual(run(), [
      '.claude/skills/demo/SKILL.md: differs',
      '.agents/skills/demo/references/a.md: missing',
      '.agents/skills/demo/extra.md: not in the source',
    ]);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
