/* @layer shared-asset-extraction @kind logic */
import { itemAt } from '../../checked-read';
import {
  DOOR_DIRECTION_MASK, DOOR_POSITION_MASK, DOOR_POSITION_SHIFT, DOOR_TYPE_SHIFT, DUNGEON_ROOMS, FAR_HALF_FIRST_POSITION,
  LEAVES_DUNGEON_DOOR_TYPES, ROOM_GRID_STEP_BY_DIRECTION, TOWARDS_ROOM_START_DIRECTIONS,
} from './second-cartridge-doors.constants';

const joinsTwoHalves = (word: number): boolean => {
  const towardsRoomStart = TOWARDS_ROOM_START_DIRECTIONS.has(word & DOOR_DIRECTION_MASK);
  const inFarHalf = ((word >>> DOOR_POSITION_SHIFT) & DOOR_POSITION_MASK) >= FAR_HALF_FIRST_POSITION;
  return towardsRoomStart === inFarHalf;
};

const staysInDungeon = (roomId: number, word: number): boolean => {
  const type = word >>> DOOR_TYPE_SHIFT;
  if (LEAVES_DUNGEON_DOOR_TYPES.has(type) || joinsTwoHalves(word)) return true;
  return DUNGEON_ROOMS.has(roomId + itemAt(ROOM_GRID_STEP_BY_DIRECTION, word & DOOR_DIRECTION_MASK, 'Door direction step'));
};

export { staysInDungeon };
