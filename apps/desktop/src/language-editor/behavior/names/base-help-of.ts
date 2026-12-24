/* @layer renderer-components @kind logic */
import type { NameEntry } from '@rotp/languages';
import { hasOwnMenuName } from './has-own-menu-name';
import type { BaseHelp } from './name-fields.type';

const baseHelpOf = (entry: NameEntry | null, base: string): BaseHelp | null => {
  if (entry === null || entry.baseline === null || entry.declaration.menuSlots.length === 0) return null;
  const { base: original } = entry.baseline;
  if (!hasOwnMenuName(entry)) return base === '' ? { from: 'empty', original } : null;
  return base === '' || base === original ? { from: 'menu-only', original } : null;
};

export { baseHelpOf };
