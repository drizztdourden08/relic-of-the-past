/* @layer shared-game @kind logic */
import type { LanguageSet } from '../../../types';
import { rulesFor } from '../../grammar/rules-for';
import { rowsByKey } from './rows-by-key';
import type { TextChange } from './text-change.type';
import { undoEntry } from './undo-entry';
import { undoRows } from './undo-rows';

const undoTextChange = (set: LanguageSet, change: TextChange, keep: ReadonlySet<string>): LanguageSet => {
  const before = new Map(change.before.dialogue.map((entry) => [entry.id, entry.tokens]));
  const after = new Map(change.after.dialogue.map((entry) => [entry.id, entry.tokens]));
  const context = { rows: rowsByKey(change.after), rules: rulesFor(set.base), keep };

  const dialogue = set.dialogue.map((entry) => {
    const from = before.get(entry.id);
    const to = after.get(entry.id);
    return from && to ? undoEntry(entry, from, to, context) : entry;
  });
  return { ...set, dialogue, nameVariables: undoRows(set, dialogue, change) };
};

export { undoTextChange };
