/* @layer shared-game @kind types */
import type { DungeonItemFamily } from '../dungeon-items/dungeon-item.type';
import type { LocationKey } from '../location-key';
import type { PickField, TicksField, ValuesOfFields } from '../setting-pattern';

type BossSpotFields = { refused: TicksField; reward: PickField };

type BossSpotCommon = Record<never, never>;

type BossSpotSetting = ValuesOfFields<BossSpotFields>;

interface BossPlace {
  id: string;
  location: LocationKey;
}

interface BossSpots {
  refused: ReadonlyMap<LocationKey, ReadonlySet<DungeonItemFamily>>;
  containers: readonly LocationKey[];
}

export type { BossPlace, BossSpotCommon, BossSpotFields, BossSpots, BossSpotSetting };
