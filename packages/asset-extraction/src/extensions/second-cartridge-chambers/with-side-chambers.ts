/* @layer shared-asset-extraction @kind logic */
import type { DungeonRoomRecord } from '../../dungeon/model';
import { chamberRecord } from './chamber-record';
import { corridorRecord } from './corridor-record';
import { CORRIDOR_ROOM, SIDE_CHAMBERS } from './side-chambers.constants';

const withSideChambers = (rooms: readonly DungeonRoomRecord[]): DungeonRoomRecord[] => [
  ...rooms.map(room => (room.id === CORRIDOR_ROOM ? corridorRecord(room, rooms) : room)),
  ...SIDE_CHAMBERS.map(chamber => chamberRecord(chamber, rooms)),
];

export { withSideChambers };
