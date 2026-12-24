/* @layer bridge-wasm @kind logic */
import { evaluateRequirement } from '@rotp/game-data';
import type { CheckRecord } from '@rotp/game-data';
import { blockCompletedChecks } from './block-completed-checks';
import { blockInventory } from './block-inventory';
import type { WriteRefusal } from './write-plan.type';

const heldRefusal = ({ fallback }: CheckRecord, block: Uint8Array): WriteRefusal | null => (
  fallback !== undefined && evaluateRequirement(fallback, blockInventory(block), blockCompletedChecks(block)) ? 'still-held' : null
);

export { heldRefusal };
