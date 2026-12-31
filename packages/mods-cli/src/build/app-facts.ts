/* @layer packages @kind logic */
import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { BundleFacts } from './bundle.type';

const REFUSED_RE = /kBoundToTheirScene\[\] = \{([^}]+)\}/;
const ICON_SETS = 'apps/desktop/node_modules/@drizztdourden08/tessera/src/primitives/icon-sets';
const ICON_RE = /^ {2}'?([a-z][a-z0-9-]*)'?:/gm;
const WANTED_MESSAGE_RE = /^(?:issue|variable)\./;

const appFacts = (root: string): BundleFacts => {
  const textAt = (path: string): string => readFileSync(join(root, path), 'utf8');
  const { version } = JSON.parse(textAt('apps/desktop/package.json')) as { version: string };
  const messages = JSON.parse(textAt('apps/desktop/src/locales/en/hud.json')) as Record<string, string>;
  const refused = REFUSED_RE.exec(textAt('core/game-hooks/mods/mod_moves.c'))?.[1];
  if (refused === undefined) throw new Error('mod_moves.c names the refused sprites in another way now.');
  const icons = globSync('{app,interface,status}.constants.ts', { cwd: join(root, ICON_SETS) }).flatMap((file) => [...textAt(`${ICON_SETS}/${file}`).matchAll(ICON_RE)].map(([, name = '']) => name));
  if (icons.length === 0) throw new Error('The icons of the app stand in another place now.');
  return {
    version,
    iconNames: [...new Set(icons)].sort(),
    hudMessages: Object.fromEntries(Object.entries(messages).filter(([key]) => WANTED_MESSAGE_RE.test(key))),
    refusedSprites: refused.split(',').map(Number),
  };
};

export { appFacts };
