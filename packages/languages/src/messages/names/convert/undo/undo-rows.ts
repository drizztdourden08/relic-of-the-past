/* @layer shared-game @kind logic */
import type { DialogueEntry } from '../../../types';
import type { SetNameVariable } from '../../../variables/types';
import { refsOf } from './refs-of';
import { rowsByKey } from './rows-by-key';
import { sameJson } from './same-json';
import type { NamedText, TextChange } from './text-change.type';

const undoRows = (current: NamedText, dialogue: DialogueEntry[], change: TextChange): SetNameVariable[] => {
  const before = rowsByKey(change.before);
  const after = rowsByKey(change.after);
  const used = new Set(dialogue.flatMap((entry) => refsOf(entry.tokens).map((token) => token.key)));

  const kept = (current.nameVariables ?? []).flatMap((row): SetNameVariable[] => {
    if (used.has(row.key) || !sameJson(row, after.get(row.key))) return [row];
    const earlier = before.get(row.key);
    return earlier ? [earlier] : [];
  });
  const removed = [...before.values()].filter((row) => !after.has(row.key) && !kept.some(({ key }) => key === row.key));
  return [...kept, ...removed];
};

export { undoRows };
