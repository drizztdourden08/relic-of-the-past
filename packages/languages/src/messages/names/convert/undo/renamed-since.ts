/* @layer shared-game @kind logic */
import type { SetNameVariable } from '../../../variables/types';
import { refsOf } from './refs-of';
import { rowsByKey } from './rows-by-key';
import { sameJson } from './same-json';
import type { NamedText, TextChange } from './text-change.type';

const keysIn = ({ dialogue }: NamedText): Set<string> => (
  new Set(dialogue.flatMap((entry) => refsOf(entry.tokens).map((token) => token.key)))
);

const renamedSince = (current: NamedText, change: TextChange): SetNameVariable[] => {
  const after = rowsByKey(change.after);
  const converted = keysIn(change.after);
  return (current.nameVariables ?? []).filter((row) => {
    const then = after.get(row.key);
    return then !== undefined && converted.has(row.key) && !sameJson(row.value, then.value);
  });
};

export { renamedSince };
