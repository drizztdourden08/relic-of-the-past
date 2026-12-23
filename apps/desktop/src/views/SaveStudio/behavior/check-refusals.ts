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

const checkRefusals = (block: Uint8Array): ReadonlyMap<CheckId, WriteRefusal> => {
  cached ??= build(block);
  return cached;
};

export { checkRefusals };
