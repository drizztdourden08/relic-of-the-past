/* @layer bridge-wasm @kind logic */
import { pendingWrites } from './pending-writes';
import type { ByteWrite, SaveChange, SaveDraft } from './save-draft.type';

const offsetsOf = ({ writes, linked }: SaveChange): number[] => [...writes, ...linked].map(({ offset }) => offset);

const joinGroup = (groups: ReadonlyArray<ReadonlySet<number>>, offsets: readonly number[]): ReadonlyArray<ReadonlySet<number>> => {
  const touched = groups.filter((group) => offsets.some((offset) => group.has(offset)));
  const apart = groups.filter((group) => !touched.includes(group));
  return [...apart, new Set([...touched.flatMap((group) => [...group]), ...offsets])];
};

const pendingGroups = (draft: SaveDraft): ByteWrite[][] => {
  const writes = pendingWrites(draft);
  return draft.log
    .map(offsetsOf)
    .reduce<ReadonlyArray<ReadonlySet<number>>>(joinGroup, [])
    .map((group) => writes.filter(({ offset }) => group.has(offset)))
    .filter((group) => group.length > 0);
};

export { pendingGroups };
