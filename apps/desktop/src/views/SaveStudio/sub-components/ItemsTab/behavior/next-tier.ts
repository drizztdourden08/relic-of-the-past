/* @layer renderer-components @kind logic */
import type { SlotSpec } from '@app/compounds/InventoryEditor';

/** The value a click steps to: the next tier above the one held, and back to none after the top. */
const nextTier = (spec: SlotSpec, current: number): number => {
  const above = spec.tiers.map((tier) => tier.value).filter((value) => value > current);
  return above.length === 0 ? 0 : Math.min(...above);
};

export { nextTier };
