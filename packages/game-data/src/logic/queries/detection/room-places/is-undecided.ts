/* @layer shared-logic @kind logic */
import { placeInRoom } from './place-in-room';
import { ROOM_PLACES } from './room-places.constants';
import type { RoomSpot } from './room-places.type';

const isUndecided = (spot: RoomSpot): boolean => spot.roomIndex in ROOM_PLACES && placeInRoom(spot) === null;

export { isUndecided };
