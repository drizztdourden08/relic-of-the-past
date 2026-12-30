/* @layer shared-game @kind types */
import type { DungeonId } from '@rotp/game-data';
import type { PickField, RangeField, SwitchField, TicksField, ValuesOfFields } from '../setting-pattern';

type EntranceId =
  | 'eastern' | 'desert-south' | 'desert-west' | 'desert-east' | 'desert-north' | 'hera' | 'castle-tower'
  | 'dark-palace' | 'swamp' | 'skull-front' | 'skull-middle-east' | 'skull-middle-west' | 'skull-back' | 'thieves' | 'ice' | 'mire'
  | 'turtle-front' | 'castle-south' | 'castle-west' | 'castle-east' | 'sanctuary' | 'tower';

interface EntranceDoor {
  id: EntranceId;
  world: 'light' | 'dark';
  dungeonId: DungeonId;
  way: string;
  back: string;
  entrance: number;
  room: number;
  area: number;
}

interface MovedEntrance {
  door: EntranceId;
  leadsTo: EntranceId;
  isUnknown?: boolean;
}

type SeedEntrances = readonly MovedEntrance[];

type EntranceFields = { dungeons: PickField; move: RangeField; worlds: SwitchField; never: TicksField };

type EntranceSetting = ValuesOfFields<EntranceFields>;

export type { EntranceDoor, EntranceFields, EntranceId, EntranceSetting, MovedEntrance, SeedEntrances };
