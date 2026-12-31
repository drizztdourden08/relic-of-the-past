/* @layer bridge-wasm @kind types */
import type { ItemId } from '@rotp/game-data';

interface OfflineHoldings {
  inventory: Set<ItemId>;
  hearts: number;
  bottles: number;
}

export type { OfflineHoldings };
