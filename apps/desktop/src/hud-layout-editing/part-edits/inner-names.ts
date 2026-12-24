/* @layer renderer-components @kind logic */
import { nodeIds } from '@rotp/hud';
import { RESERVED_ID_SIGNS } from './part-edits.constants';

const freeId = (id: string, taken: ReadonlySet<string>): string => {
  const stem = id.replace(RESERVED_ID_SIGNS, '-');
  let next = stem;
  for (let number = 2; taken.has(next); number += 1) next = `${stem}-${number}`;
  return next;
};

const innerNames = (tree: unknown, takenIds: readonly string[]): ReadonlyMap<string, string> => {
  const taken = new Set(takenIds);
  const names = new Map<string, string>();
  nodeIds(tree).forEach((id) => {
    if (names.has(id)) return;
    const next = freeId(id, taken);
    taken.add(next);
    names.set(id, next);
  });
  return names;
};

export { innerNames };
