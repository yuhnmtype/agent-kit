import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { checkRepo } from '../scripts/lib/check.mjs';

const skill = ({ name = 'demo', description = 'Does a demo.', body = 'Body.' } = {}) =>
  `---\nname: "${name}"\ndescription: ${description}\n---\n\n${body}\n`;

const lines = (n) => Array(n).fill('x').join('\n');

function run(files) {
  const root = mkdtempSync(join(tmpdir(), 'check-'));
  try {
    for (const [path, content] of Object.entries(files)) {
      const full = join(root, 'skills', 'demo', path);
      mkdirSync(dirname(full), { recursive: true });
      writeFileSync(full, content);
    }
    return checkRepo(root);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

test('good fixture passes', () => {
  const body = '[a](references/a.md#top) and references/a.md, [web](https://example.com), [mail](mailto:a@example.com), [here](#x)';
  assert.deepEqual(run({ 'SKILL.md': skill({ body }), 'references/a.md': 'ok' }), []);
});

test('exactly 150 lines passes', () => {
  assert.deepEqual(run({ 'SKILL.md': skill({ body: lines(145) }) }), []);
});

test('CRLF file passes', () => {
  assert.deepEqual(run({ 'SKILL.md': skill().replaceAll('\n', '\r\n') }), []);
});

test('repo without skills/ passes', () => {
  const root = mkdtempSync(join(tmpdir(), 'check-'));
  try {
    assert.deepEqual(checkRepo(root), []);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

// Fake keys are joined at runtime so no file holds a key-like string.
const bad = {
  'no SKILL.md': [{ 'notes.md': 'x' }, /SKILL\.md is missing/],
  'no frontmatter': [{ 'SKILL.md': 'Body.\n' }, /frontmatter is missing/],
  'no name': [{ 'SKILL.md': '---\ndescription: d\n---\n' }, /no name/],
  'no description': [{ 'SKILL.md': '---\nname: demo\n---\n' }, /no description/],
  'name differs from folder': [{ 'SKILL.md': skill({ name: 'other' }) }, /does not equal/],
  'multi-line description': [{ 'SKILL.md': skill({ description: '>\n  text' }) }, /one line/],
  'long description': [{ 'SKILL.md': skill({ description: 'a'.repeat(1025) }) }, /1025 characters/],
  'angle brackets': [{ 'SKILL.md': skill({ description: 'Use <this>.' }) }, /angle brackets/],
  'too many lines': [{ 'SKILL.md': skill({ body: lines(146) }) }, /151 lines/],
  'broken link': [{ 'SKILL.md': skill({ body: '[a](missing.md)' }) }, /missing file: missing\.md/],
  'broken references path': [{ 'SKILL.md': skill({ body: 'Read `references/no.md`.' }) }, /missing file: references\/no\.md/],
  'absolute Windows link': [{ 'SKILL.md': skill({ body: '[a](C:/Users/x/a.md)' }) }, /absolute path: C:/],
  'absolute Unix link': [{ 'SKILL.md': skill({ body: '[a](/home/x/a.md)' }) }, /absolute path: \/home/],
  'file: link': [{ 'SKILL.md': skill({ body: '[a](file:///C:/x.md)' }) }, /file: link: file:\/\/\/C:\/x\.md/],
  'uppercase FILE: link': [{ 'SKILL.md': skill({ body: '[a](FILE:///C:/x.md)' }) }, /file: link: FILE:\/\/\/C:\/x\.md/],
  'API key': [{ 'SKILL.md': skill({ body: ['sk', 'a1'.repeat(12)].join('-') }) }, /looks like a key/],
  'private key in another file': [
    { 'SKILL.md': skill(), 'scripts/k.txt': ['-----BEGIN', 'PRIVATE', 'KEY-----'].join(' ') },
    /scripts\/k\.txt has a string that looks like a key/,
  ],
};

for (const [title, [files, expected]] of Object.entries(bad)) {
  test(`bad fixture: ${title}`, () => {
    const errors = run(files);
    assert.equal(errors.length, 1, errors.join('; '));
    assert.match(errors[0], expected);
  });
}
