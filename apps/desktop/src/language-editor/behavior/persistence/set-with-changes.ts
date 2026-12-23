/* @layer renderer-components @kind logic */
import type { LanguageSet } from '@rotp/languages';
import type { SetChanges } from './set-changes.type';

const setWithChanges = (stored: LanguageSet, changes: SetChanges): unknown => {
  const { parts, dropped, lines } = changes;
  const changed = new Map(lines.map((entry) => [entry.id, entry]));
  const kept = Object.entries(stored).filter(([key]) => !dropped.includes(key));
  return {
    ...Object.fromEntries(kept),
    dialogue: stored.dialogue.map((entry) => changed.get(entry.id) ?? entry),
    ...parts,
  };
};

export { setWithChanges };
