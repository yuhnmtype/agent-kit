// Usage: node scripts/sync-check.mjs
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { skillNames } from './lib/check.mjs';
import { compare, install, TARGETS } from './lib/sync.mjs';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..');
const count = skillNames(repo).length;
if (!count) throw new Error('no skills to check');
const tmp = mkdtempSync(join(tmpdir(), 'sync-'));
try {
  const errors = compare(repo, install(repo, tmp));
  for (const e of errors) console.error(e);
  console.log(`${count} skill(s), ${TARGETS.length} targets, ${errors.length} mismatch(es)`);
  process.exitCode = errors.length ? 1 : 0;
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
