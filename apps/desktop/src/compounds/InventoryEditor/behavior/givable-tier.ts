/* @layer renderer-components @kind logic */
import type { SlotSpec, TierOption } from '../InventoryEditor.type';

const givableTier = (spec: SlotSpec): TierOption | undefined =>
  spec.tiers.find((tier) => tier.value > 0 && tier.receiveItemId !== undefined);

export { givableTier };
