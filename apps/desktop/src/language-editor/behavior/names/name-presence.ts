/* @layer renderer-components @kind logic */
import type { NameEntry } from '@rotp/languages';
import type { NamePresence } from './name-presence.type';

const namePresence = (entry: NameEntry | null, lines: number, found: ReadonlySet<string> | null): NamePresence => {
  if (entry === null) return 'linked';
  if (entry.baseline === null || lines > 0 || found === null) return 'linked';
  if (found.has(entry.declaration.key)) return 'unlinked';
  return entry.declaration.menuSlots.length > 0 ? 'menu-only' : 'absent';
};

export { namePresence };
