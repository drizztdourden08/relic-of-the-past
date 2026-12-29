/* @layer shared-game @kind types */
import type { DungeonId } from '@rotp/game-data';
import type { NumberField, PickField, SwitchField, ValuesOfFields } from '../setting-pattern';

type DungeonKeyFields = { small: PickField; start: NumberField };

type DungeonKeyCommon = { skeleton: SwitchField; big_skeleton: SwitchField };

type DungeonKeyPlaceSetting = ValuesOfFields<DungeonKeyFields>;

interface DungeonKeySetting {
  rings: ReadonlySet<DungeonId>;
  start: ReadonlyMap<DungeonId, number>;
  skeleton: boolean;
  bigSkeleton: boolean;
}

export type { DungeonKeyCommon, DungeonKeyFields, DungeonKeyPlaceSetting, DungeonKeySetting };
