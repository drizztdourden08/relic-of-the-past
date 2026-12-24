/* @layer bridge-wasm @kind logic */
import { evaluateRequirement } from '@rotp/game-data';
import type { CheckRecord, ItemId } from '@rotp/game-data';
import { isWritable, markPlanOf } from '../cheat-check-mark';

const isFactInSave = (check: CheckRecord, itemId: ItemId): boolean => {
  const { fallback } = check;
  if (isWritable(markPlanOf(check))) return true;
  return fallback !== undefined && evaluateRequirement(fallback, new Set([itemId]), new Set());
};

export { isFactInSave };
