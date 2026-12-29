// Usage: node scripts/check.mjs [repo-root]
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkRepo, skillNames } from './lib/check.mjs';

const root = process.argv[2] ?? join(dirname(fileURLToPath(import.meta.url)), '..');
const errors = checkRepo(root);
for (const e of errors) console.error(e);
console.log(`${skillNames(root).length} skill(s) checked, ${errors.length} error(s)`);
process.exitCode = errors.length ? 1 : 0;
