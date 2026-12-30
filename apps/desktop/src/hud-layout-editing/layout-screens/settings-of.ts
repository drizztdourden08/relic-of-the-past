/* @layer renderer-components @kind logic */
import { DIGITS } from './settings-of.constants';
import type { RootPath } from '../layout-roots';
import type { SettingsTarget } from './layout-screens.type';

const pathOf = (key: string): RootPath =>
  key.split('.').slice(0, -1).map((step) => (DIGITS.test(step) ? Number(step) : step));

const settingsOf = (key: string): SettingsTarget | null => {
  if (key.startsWith('notices.')) return { table: 'notices', path: ['notices'] };
  if (key.startsWith('quick.')) return { table: 'quick', path: ['quick'] };
  if (key.startsWith('menu.pages.') || key.startsWith('files.pages.')) return { table: 'page', path: pathOf(key) };
  if (key.startsWith('menu.panels.')) return { table: 'panel', path: pathOf(key) };
  if (key.startsWith('files.')) return { table: 'menu', path: ['files'] };
  return key.startsWith('menu.') ? { table: 'menu', path: ['menu'] } : null;
};

export { settingsOf };
