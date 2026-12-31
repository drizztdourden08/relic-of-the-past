/* @layer packages @kind logic */
import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { BundleFacts } from './bundle.type';
import { ICON_RE, ICON_SETS, WANTED_MESSAGE_RE } from './app-facts.constants';

const appFacts = (root: string): BundleFacts => {
  const textAt = (path: string): string => readFileSync(join(root, path), 'utf8');
  const { version } = JSON.parse(textAt('apps/desktop/package.json')) as { version: string };
  const messages = JSON.parse(textAt('apps/desktop/src/locales/en/hud.json')) as Record<string, string>;
  const icons = globSync('{app,interface,status}.constants.ts', { cwd: join(root, ICON_SETS) }).flatMap((file) => [...textAt(`${ICON_SETS}/${file}`).matchAll(ICON_RE)].map(([, name = '']) => name));
  if (icons.length === 0) throw new Error('The icons of the app stand in another place now.');
  return {
    version,
    iconNames: [...new Set(icons)].sort(),
    hudMessages: Object.fromEntries(Object.entries(messages).filter(([key]) => WANTED_MESSAGE_RE.test(key))),
  };
};

export { appFacts };
