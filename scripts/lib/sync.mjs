// Installs skills/ with the skills CLI into a temporary folder and compares hashes.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { listFiles, skillNames } from './check.mjs';

export const TARGETS = ['.claude/skills', '.agents/skills']; // Claude Code; Codex and Antigravity
const hash = (file) => createHash('sha256').update(readFileSync(file)).digest('hex');

export function install(repo, tmp) {
  // cmd.exe expands % and a quote would end the quoting.
  if (/["%]/.test(repo)) throw new Error('repo path must not contain " or %');
  const project = join(tmp, 'project');
  const home = join(tmp, 'home');
  const own = {
    HOME: home,
    USERPROFILE: home,
    APPDATA: join(home, 'AppData', 'Roaming'),
    LOCALAPPDATA: join(home, 'AppData', 'Local'),
    XDG_CONFIG_HOME: join(home, '.config'),
    npm_config_cache: join(tmp, 'npm-cache'),
    DISABLE_TELEMETRY: '1',
  };
  for (const dir of [project, own.APPDATA, own.LOCALAPPDATA]) mkdirSync(dir, { recursive: true });

  // Windows variable names ignore case, so drop any other spelling before overriding.
  const replaced = new Set(Object.keys(own).map((k) => k.toUpperCase()));
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !replaced.has(k.toUpperCase())));

  // A shell is needed because Windows cannot spawn npx.cmd directly. Only the repo path varies.
  const command = `npx --yes skills@1.12.2 add "${repo}" -s "*" -a claude-code -a codex -a antigravity --copy -y`;
  const result = spawnSync(command, {
    cwd: project,
    env: { ...env, ...own },
    shell: true,
    encoding: 'utf8',
    timeout: 300_000,
  });
  if (result.status !== 0) {
    throw new Error(`skills add failed (${result.status}):\n${result.stdout}${result.stderr}${result.error ?? ''}`);
  }
  return project;
}

// Only the skill folders are compared, so skills-lock.json is ignored.
export function compare(repo, project) {
  const errors = [];
  for (const target of TARGETS) {
    for (const name of skillNames(repo)) {
      const source = join(repo, 'skills', name);
      const copy = join(project, target, name);
      const wanted = listFiles(source);
      const found = existsSync(copy) ? listFiles(copy) : [];
      for (const file of wanted) {
        if (!found.includes(file)) errors.push(`${target}/${name}/${file}: missing`);
        else if (hash(join(source, file)) !== hash(join(copy, file))) errors.push(`${target}/${name}/${file}: differs`);
      }
      for (const file of found) {
        if (!wanted.includes(file)) errors.push(`${target}/${name}/${file}: not in the source`);
      }
    }
  }
  return errors;
}
