/* @layer bridge-wasm @kind logic */
import type { ItemId } from '@rotp/game-data';
import type { KeptHoldings } from '@rotp/randomizer';
import { SWORD_AT_THE_SMITHS } from '../inventory/inventory.constants';
import { bottlesOf, inventoryToItemSet } from '../inventory';
import type { RawInventoryState } from '../inventory';
import { AWAKE_FLUTE, FLUTE, HEALTH_PER_PIECE, OWNED_KIND, SILVER_BOW } from './kept-holdings.constants';

const fluteRung = (items: ReadonlySet<ItemId>): number => {
  if (items.has(AWAKE_FLUTE)) return 2;
  return items.has(FLUTE) ? 1 : 0;
};

const bowRung = (bow: number, ownsSilver: boolean): number => {
  if (bow === 0) return 0;
  return ownsSilver || bow >= SILVER_BOW ? 2 : 1;
};

const keptHoldingsOf = (raw: RawInventoryState, ownedTier: (kind: number) => number): KeptHoldings => {
  const items = inventoryToItemSet(raw);
  return {
    items,
    rungs: {
      sword: Math.max(raw.sword, ownedTier(OWNED_KIND.sword)),
      glove: Math.max(raw.gloves, ownedTier(OWNED_KIND.gloves)),
      mail: Math.max(raw.armor, ownedTier(OWNED_KIND.mail)),
      bow: bowRung(raw.bow, ownedTier(OWNED_KIND.silverArrows) > 0),
      flute: fluteRung(items),
    },
    bottles: bottlesOf(raw),
    heartPieces: raw.healthCapacity / HEALTH_PER_PIECE + raw.heartPieces,
    isSwordAway: raw.sword === SWORD_AT_THE_SMITHS,
  };
};

export { keptHoldingsOf };
