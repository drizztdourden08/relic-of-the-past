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

interface CaveDoor extends DoorParts {
  kind: 'cave';
  screenId: ScreenId;
}

type EntranceDoor = DungeonDoor | CaveDoor;

type EntranceGroups = readonly (readonly EntranceDoor[])[];

interface MovedEntrance {
  door: EntranceId;
  leadsTo: EntranceId;
  isUnknown?: boolean;
}

type SeedEntrances = readonly MovedEntrance[];

type EntranceFields = {
  dungeons: PickField; caves: PickField; move: RangeField; worlds: SwitchField; never: TicksField; stay: TicksField;
};

type EntranceSetting = ValuesOfFields<EntranceFields>;

export type {
  CaveDoor, DungeonDoor, EntranceDoor, EntranceFields, EntranceGroups, EntranceId, EntranceSetting, MovedEntrance, SeedEntrances,
};
