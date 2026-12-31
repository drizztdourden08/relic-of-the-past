/* @layer shared-game @kind types */
import type { CapacityFamilyId, CapacityProfile } from '../world/capacity';
import type { ItemKey } from '../world/item-ids';

type LadderName = 'sword' | 'glove' | 'mail' | 'bow' | 'flute';

interface ItemLadder {
  progressive: readonly ItemKey[];
  rungs: readonly (readonly ItemKey[])[];
}

interface KeptHoldings {
  items: ReadonlySet<ItemKey>;
  rungs: Readonly<Record<LadderName, number>>;
  bottles: number;
  heartPieces: number;
  goalPieces: number;
  capacityRungs: Readonly<Record<CapacityFamilyId, number>>;
  isSwordAway: boolean;
}

interface OwedItems {
  opened: readonly ItemKey[];
  others: readonly ItemKey[];
  capacity: CapacityProfile;
}

export type { ItemLadder, KeptHoldings, LadderName, OwedItems };
