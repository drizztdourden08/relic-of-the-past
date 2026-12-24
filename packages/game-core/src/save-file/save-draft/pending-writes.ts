/* @layer bridge-wasm @kind logic */
import type { ByteWrite, SaveDraft } from './save-draft.type';

const pendingWrites = ({ base, block }: Pick<SaveDraft, 'base' | 'block'>): ByteWrite[] => {
  const writes: ByteWrite[] = [];
  block.forEach((after, offset) => {
    const before = base[offset] ?? 0;
    if (before !== after) writes.push({ offset, before, after });
  });
  return writes;
};

export { pendingWrites };
