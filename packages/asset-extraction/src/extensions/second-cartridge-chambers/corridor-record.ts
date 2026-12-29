/* @layer shared-asset-extraction @kind logic */
import type { DungeonRoomRecord } from '../../dungeon/model';
import { parseHeaderBytes } from '../../sources/gba-alttp';
import { patchedLayers } from './patched-layers';
import {
  COMPASS_CHAMBER_ROOM, CORRIDOR_PATCHES, EAST_TRAVEL_BYTE, MAP_CHAMBER_ROOM, WEST_TRAVEL_BYTE,
} from './side-chambers.constants';

const corridorRecord = (corridor: DungeonRoomRecord, rooms: readonly DungeonRoomRecord[]): DungeonRoomRecord => {
  const header = Buffer.from(corridor.header.nativeBytes);
  header[WEST_TRAVEL_BYTE] = MAP_CHAMBER_ROOM;
  header[EAST_TRAVEL_BYTE] = COMPASS_CHAMBER_ROOM;
  return { ...corridor, header: parseHeaderBytes(header), layers: patchedLayers(corridor, CORRIDOR_PATCHES, rooms) };
};

export { corridorRecord };
