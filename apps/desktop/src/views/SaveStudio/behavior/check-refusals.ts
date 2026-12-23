/* @layer renderer-components @kind logic */
import { all } from '@rotp/game-data';
import type { CheckId } from '@rotp/game-data';
import { checkWritesOf } from '@rotp/navigation';
import type { WriteRefusal } from '@rotp/navigation';

const build = (block: Uint8Array): ReadonlyMap<CheckId, WriteRefusal> => {
  const refusals = new Map<CheckId, WriteRefusal>();
  for (const check of all('check')) {
    const plan = checkWritesOf(check, block, true);
    if ('refusal' in plan) refusals.set(check.id, plan.refusal);
  }
  return refusals;
};

let cached: ReadonlyMap<CheckId, WriteRefusal> | null = null;

/**
 * The records the studio refuses to write, with the reason. A refusal comes from the
 * record, never from the bytes of the file, so the first block asked settles it.
 */
const checkRefusals = (block: Uint8Array): ReadonlyMap<CheckId, WriteRefusal> => {
  cached ??= build(block);
  return cached;
};

export { checkRefusals };
