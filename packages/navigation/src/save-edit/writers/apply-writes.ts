/* @layer bridge-wasm @kind logic */
import type { PlannedWrite } from './write-plan.type';

const applyWrites = (scratch: Uint8Array, writes: readonly PlannedWrite[]): void => {
  for (const { offset, after } of writes) {
    if (offset >= 0 && offset < scratch.length) scratch[offset] = after;
  }
};

export { applyWrites };
