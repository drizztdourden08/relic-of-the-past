/* @layer bridge-wasm @kind logic */
import type { CheckRecord } from '@rotp/game-data';
import type { OriginalGrantPlan } from './cheat-check-grant.type';
import { isFactInSave } from './is-fact-in-save';
import { originalItemOf } from './original-item-of';
import { recordRefusalOf } from './record-refusal-of';

const planOriginalGrant = (check: CheckRecord): OriginalGrantPlan => {
  const refusal = recordRefusalOf(check);
  if (refusal !== null) return { refusal };
  const [itemId, secondItemId] = check.vanillaItemIds;
  if (itemId === undefined || secondItemId !== undefined) return { refusal: 'no-item' };
  const item = originalItemOf(itemId);
  if ('refusal' in item || isFactInSave(check, itemId)) return item;
  return { refusal: 'no-fact' };
};

export { planOriginalGrant };
