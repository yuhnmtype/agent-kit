import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

test('check.mjs called through a link still checks', () => {
  const tmp = mkdtempSync(join(tmpdir(), 'cli-'));
  try {
    const repo = join(tmp, 'repo');
    cpSync(fileURLToPath(new URL('../scripts', import.meta.url)), join(repo, 'scripts'), { recursive: true });
    mkdirSync(join(repo, 'skills', 'demo'), { recursive: true });
    writeFileSync(join(repo, 'skills', 'demo', 'SKILL.md'), '---\nname: other\ndescription: d\n---\n');
    // A junction needs no admin rights on Windows; other systems ignore the type.
    const link = join(tmp, 'link');
    symlinkSync(repo, link, 'junction');

    const result = spawnSync(process.execPath, [join(link, 'scripts', 'check.mjs')], { encoding: 'utf8' });
    assert.equal(result.status, 1, `stdout: ${result.stdout} stderr: ${result.stderr}`);
    assert.match(result.stderr, /does not equal the folder name/);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});
