/* @layer bridge-wasm @kind logic */
import type { CheckRecord } from '@rotp/game-data';
import { applyWrites } from './apply-writes';
import { diffWrites } from './diff-writes';
import { FACT_WRITERS } from './fact-writers.constants';
import { heldRefusal } from './held-refusal';
import type { WritePlan, WriteRefusal } from './write-plan.type';

const recordRefusal = ({ statusOnly, derived, derivedDungeon, shop, pond, gameId }: CheckRecord): WriteRefusal | null => {
  if (statusOnly === true || derived !== undefined || derivedDungeon !== undefined) return 'derived';
  if (shop !== undefined || pond !== undefined || gameId.shopSeam !== undefined) return 'shop-or-pond';
  return null;
};

const checkWritesOf = (check: CheckRecord, block: Uint8Array, done: boolean): WritePlan => {
  const refusal = recordRefusal(check) ?? (done ? null : heldRefusal(check, block));
  if (refusal !== null) return { refusal };
  const scratch = block.slice();
  let facts = 0;
  for (const writer of FACT_WRITERS) {
    const result = writer(check.gameId, scratch, done);
    if (typeof result === 'string') return { refusal: result };
    if (result !== null) {
      facts += 1;
      applyWrites(scratch, result);
    }
  }
  return facts === 0 ? { refusal: 'no-detection' } : { writes: diffWrites(block, scratch) };
};

export { checkWritesOf };
