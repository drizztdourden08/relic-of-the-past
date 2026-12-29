/* @layer shared-game @kind types */
import type { RegionId } from '@rotp/game-data';
import type { RangeField, SwitchField, TicksField } from '../setting-pattern';

type UniversalKeyFields = Record<never, never>;

type UniversalKeyCommon = { found: RangeField; shops: TicksField; price: RangeField; big_skeleton: SwitchField };

interface KeyShop {
  id: string;
  slot: number;
  region: RegionId;
}

interface KeyShelf {
  shop: string;
  price: number;
}

interface UniversalKeys {
  found: number;
  shelves: readonly KeyShelf[];
}

export type { KeyShelf, KeyShop, UniversalKeyCommon, UniversalKeyFields, UniversalKeys };
