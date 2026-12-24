/* @layer tooling-scripts @kind build */
import { existsSync, readdirSync, statSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { APP_PACKAGE_JSON, EN_RANDOMIZER_MESSAGES, OUT_DIR, PACKAGE_DIR, PUBLIC_DIR, RELEASE_ASSETS_DIR, ROOT } from './apworld.constants.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const BUILT_INDEX = path.join(PUBLIC_DIR, 'builds.json');
const RELEASE_INDEX = path.join(OUT_DIR, 'relic_of_the_past.apworld.json');
const IGNORED_NAMES = new Set(['node_modules', '__pycache__']);

const SOURCE_ROOTS = [PACKAGE_DIR, HERE, RELEASE_ASSETS_DIR, path.join(ROOT, 'packages')];

const newestUnder = (target) => {
  const stat = statSync(target);
  if (!stat.isDirectory()) return stat.mtimeMs;
  return readdirSync(target)
    .filter((name) => !IGNORED_NAMES.has(name))
    .reduce((newest, name) => Math.max(newest, newestUnder(path.join(target, name))), 0);
};

const isCurrent = () => {
  if (!existsSync(BUILT_INDEX) || !existsSync(RELEASE_INDEX)) return false;
  const builtAt = statSync(BUILT_INDEX).mtimeMs;
  return [APP_PACKAGE_JSON, ...EN_RANDOMIZER_MESSAGES, ...SOURCE_ROOTS].every((source) => newestUnder(source) <= builtAt);
};

if (isCurrent()) {
  console.log('ensure-apworld: up to date');
} else {
  const build = spawnSync(process.execPath, [path.join(HERE, 'build-apworld.mjs')], { stdio: 'inherit', windowsHide: true });
  process.exit(build.status ?? 1);
}
