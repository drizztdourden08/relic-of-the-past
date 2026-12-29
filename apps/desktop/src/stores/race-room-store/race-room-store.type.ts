/* @layer renderer-stores @kind types */
import type { RacePlace, RoomRules } from '@rotp/race-lobby';

interface RaceRoomStore {
  rules: RoomRules;
  places: readonly RacePlace[];
}

export type { RaceRoomStore };
