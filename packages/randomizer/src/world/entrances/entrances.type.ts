/* @layer shared-game @kind types */
import type { DungeonId, ScreenId } from '@rotp/game-data';
import type { PickField, RangeField, SwitchField, TicksField, ValuesOfFields } from '../setting-pattern';
import type { EntranceId } from './entrance-id.type';

interface DoorParts {
  id: EntranceId;
  world: 'light' | 'dark';
  way: string;
  spot: number;
  entrance: number;
  room: number;
  area: number;
}

interface DungeonDoor extends DoorParts {
  kind: 'dungeon';
  dungeonId: DungeonId;
  back: string;
}

interface HouseDoor extends DoorParts {
  kind: 'cave' | 'shop';
  screenId: ScreenId;
}

interface PassageDoor extends DoorParts {
  kind: 'passage';
  cave: 'elder' | 'brothers' | 'return' | 'spectacle' | 'spiral' | 'ascension' | 'paradox' | 'bumper' | 'superbunny' | 'hookshot';
  side: 'west' | 'east' | 'top' | 'middle' | 'bottom' | 'peak' | 'front' | 'back';
  back: string;
}

type EntranceDoor = DungeonDoor | HouseDoor | PassageDoor;

type EntranceGroups = readonly (readonly EntranceDoor[])[];

interface MovedEntrance {
  door: EntranceId;
  leadsTo: EntranceId;
  isUnknown?: boolean;
}

type SeedEntrances = readonly MovedEntrance[];

type EntranceFields = {
  dungeons: PickField; caves: PickField; shops: PickField; passages: PickField; move: RangeField; worlds: SwitchField;
  never: TicksField; stay: TicksField; keep: TicksField; hold: TicksField;
};

type EntranceSetting = ValuesOfFields<EntranceFields>;

export type {
  DungeonDoor, EntranceDoor, EntranceFields, EntranceGroups, EntranceId, EntranceSetting, HouseDoor, MovedEntrance, PassageDoor,
  SeedEntrances,
};
