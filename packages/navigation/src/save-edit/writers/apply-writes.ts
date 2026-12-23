/* @layer bridge-wasm @kind logic */
import type { PlannedWrite } from './write-plan.type';

/** Puts the writes into a working copy of the block, so the next plan reads what this one left. */
const applyWrites = (scratch: Uint8Array, writes: readonly PlannedWrite[]): void => {
  for (const { offset, after } of writes) {
    if (offset >= 0 && offset < scratch.length) scratch[offset] = after;
  }
};

export { applyWrites };
