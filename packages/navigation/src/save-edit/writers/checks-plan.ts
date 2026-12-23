/* @layer bridge-wasm @kind logic */
import type { CheckRecord } from '@rotp/game-data';
import { diffWrites } from './diff-writes';
import { guardWrites } from './guard-writes';
import { markChecks } from './mark-checks';
import type { ChecksPlan } from './write-plan.type';

/** The writes that mark a list of checks in order, each one reading what the ones before it left. */
const checksPlan = (checks: readonly CheckRecord[], done: boolean, block: Uint8Array): ChecksPlan => {
  const scratch = block.slice();
  const refused = markChecks(scratch, checks, done);
  return { writes: guardWrites(diffWrites(block, scratch)), refused };
};

export { checksPlan };
