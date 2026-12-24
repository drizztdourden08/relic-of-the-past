/* @layer bridge-wasm @kind logic */
import { mergeWrite } from './merge-write';
import { pendingWrites } from './pending-writes';
import type { ByteWrite, SaveDraft } from './save-draft.type';

const holdsAll = (block: Uint8Array, writes: readonly ByteWrite[]): boolean => (
  writes.length > 0 && writes.every((write) => mergeWrite(block, write).after === block[write.offset])
);

const heldCount = ({ base, log }: Pick<SaveDraft, 'base' | 'log'>, block: Uint8Array): number => {
  const reached = base.slice();
  let held = 0;
  log.forEach(({ writes, linked }, index) => {
    for (const { offset, after } of [...writes, ...linked]) reached[offset] = after;
    if (holdsAll(block, pendingWrites({ base, block: reached }))) held = index + 1;
  });
  return held;
};

export { heldCount };
