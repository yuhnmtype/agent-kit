// Structure check for every skills/*/SKILL.md.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { isAbsolute, join, relative, resolve } from 'node:path';

const SECRETS = [
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /\bsk-[A-Za-z0-9_-]{20,}/,
  /\bgh[pousr]_[A-Za-z0-9]{36}/,
  /\bgithub_pat_[A-Za-z0-9_]{40,}/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /\bAIza[0-9A-Za-z_-]{35}/,
  /\bxox[abprs]-[A-Za-z0-9-]{10,}/,
];

export function listFiles(dir) {
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile())
    .map((e) => relative(dir, join(e.parentPath, e.name)).replaceAll('\\', '/'))
    .sort();
}

export function skillNames(root) {
  const skills = join(root, 'skills');
  if (!existsSync(skills)) return [];
  return readdirSync(skills, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name);
}

// shortcut: single-line `key: value` only, use a YAML parser if a skill needs multi-line values
function frontmatter(text) {
  const block = /^---\n([\s\S]*?)\n---(\n|$)/.exec(text)?.[1];
  if (block === undefined) return null;
  return Object.fromEntries(
    block.split('\n').flatMap((line) => {
      const m = /^([\w-]+):\s*(.*?)\s*$/.exec(line);
      return m ? [[m[1], m[2].replace(/^(["'])(.*)\1$/, '$2')]] : [];
    }),
  );
}

function references(text) {
  const links = [...text.matchAll(/\]\(\s*<?([^)\s>]+)/g)].map((m) => m[1]);
  const paths = [...text.matchAll(/(?<![\w./-])references\/[\w./-]*\w/g)].map((m) => m[0]);
  return new Set(
    [...links, ...paths]
      // Two or more letters before the colon, so a drive letter is not read as a URL scheme.
      // Keep file: links so checkSkill reports them as errors.
      .filter((t) => !/^(?:(?!file:)[a-z][a-z0-9+.-]+:|#)/i.test(t))
      .map((t) => t.split('#')[0]),
  );
}

export function checkSkill(dir, folder) {
  const errors = [];
  const fail = (msg) => errors.push(`${folder}: ${msg}`);
  const file = join(dir, 'SKILL.md');
  if (!existsSync(file)) return [`${folder}: SKILL.md is missing`];
  const text = readFileSync(file, 'utf8').replace(/^\uFEFF/, '').replaceAll('\r\n', '\n');

  const meta = frontmatter(text);
  if (!meta) fail('frontmatter is missing');
  else {
    const { name, description } = meta;
    if (!name) fail('frontmatter has no name');
    else if (name !== folder) fail(`name "${name}" does not equal the folder name`);
    if (!description) fail('frontmatter has no description');
    else if (/^[|>][+-]?$/.test(description)) fail('description must be on one line');
    else {
      if (description.length > 1024) fail(`description has ${description.length} characters (max 1024)`);
      if (/[<>]/.test(description)) fail('description has angle brackets');
    }
  }

  const lines = text.replace(/\n$/, '').split('\n').length;
  if (lines > 150) fail(`SKILL.md has ${lines} lines (max 150)`);

  for (const target of references(text)) {
    if (/^file:/i.test(target)) fail(`file: link: ${target}`);
    else if (/^[a-z]:/i.test(target) || isAbsolute(target)) fail(`absolute path: ${target}`);
    else if (!existsSync(resolve(dir, target))) fail(`missing file: ${target}`);
  }

  for (const path of listFiles(dir)) {
    const content = readFileSync(join(dir, path), 'utf8');
    if (SECRETS.some((re) => re.test(content))) fail(`${path} has a string that looks like a key`);
  }
  return errors;
}

export function checkRepo(root) {
  return skillNames(root).flatMap((name) => checkSkill(join(root, 'skills', name), name));
}
