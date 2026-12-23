/* @layer bridge-wasm @kind logic */
import type { PlannedWrite } from './write-plan.type';

/** One write per byte the working copy holds differently from the block. */
const diffWrites = (block: Uint8Array, scratch: Uint8Array): PlannedWrite[] => {
  const writes: PlannedWrite[] = [];
  scratch.forEach((after, offset) => {
    if (block[offset] !== after) writes.push({ offset, after });
  });
  return writes;
};

export { diffWrites };
