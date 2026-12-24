/* @layer renderer-components @kind logic */
import type { LanguageSet } from '@rotp/languages';
import type { SetChanges } from './set-changes.type';

const isSame = (left: unknown, right: unknown): boolean =>
  left === right || JSON.stringify(left) === JSON.stringify(right);

const hasSameLines = (set: LanguageSet, stored: LanguageSet): boolean =>
  set.dialogue.length === stored.dialogue.length
  && set.dialogue.every((entry, at) => entry.id === stored.dialogue[at]?.id);

const setChangesOf = (set: LanguageSet, stored: LanguageSet): SetChanges => {
  const before = new Map<string, unknown>(Object.entries(stored));
  const after = new Map<string, unknown>(Object.entries(set));
  const byLine = hasSameLines(set, stored);
  const changed = [...after].filter(([key, value]) => (
    key === 'dialogue' ? !byLine : value !== undefined && !isSame(value, before.get(key))
  ));

  return {
    id: set.id,
    parts: Object.fromEntries(changed),
    dropped: [...before.keys()].filter((key) => after.get(key) === undefined),
    lines: byLine ? set.dialogue.filter((entry, at) => !isSame(entry, stored.dialogue[at])) : [],
  };
};

export { setChangesOf };
