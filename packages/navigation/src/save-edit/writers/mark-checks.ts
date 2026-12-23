/* @layer bridge-wasm @kind logic */
import type { CheckRecord } from '@rotp/game-data';
import { applyWrites } from './apply-writes';
import { checkWritesOf } from './check-writes-of';

const markChecks = (scratch: Uint8Array, checks: readonly CheckRecord[], done: boolean): number => {
  let refused = 0;
  for (const check of checks) {
    const plan = checkWritesOf(check, scratch, done);
    if ('refusal' in plan) refused += 1;
    else applyWrites(scratch, plan.writes);
  }
  return refused;
};

export { markChecks };
