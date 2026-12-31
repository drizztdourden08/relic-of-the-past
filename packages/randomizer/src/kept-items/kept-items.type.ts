/* @layer shared-game @kind types */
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
  isSwordAway: boolean;
}

interface OwedItems {
  opened: readonly ItemKey[];
  others: readonly ItemKey[];
}

export type { ItemLadder, KeptHoldings, LadderName, OwedItems };
