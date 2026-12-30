/* @layer shared-game @kind types */
import type { DungeonId, ItemId } from '@rotp/game-data';
import type { LocationKey } from '../location-key';
import type { PickField, SwitchField, ValuesOfFields } from '../setting-pattern';

type PrizeFields = { way: PickField; which: PickField };

type PrizeCommon = { shuffle: SwitchField; alike: SwitchField };

type PrizeSetting = ValuesOfFields<PrizeFields>;

interface PrizePlace {
  id: string;
  dungeon: DungeonId;
  slot: LocationKey;
  original: ItemId;
}

interface PrizeGroup {
  slots: readonly LocationKey[];
  items: readonly ItemId[];
}

interface PrizePlan {
  fixed: ReadonlyMap<LocationKey, ItemId>;
  groups: readonly PrizeGroup[];
}

export type { PrizeCommon, PrizeFields, PrizeGroup, PrizePlace, PrizePlan, PrizeSetting };
