/* @layer bridge-wasm @kind logic */
import { doorNeed } from './door-need';
import { ROOM_DOORS } from './route.constants';

const isRoomDoor = (need: string): boolean => ROOM_DOORS.has(doorNeed(need)?.kind ?? '');

export { isRoomDoor };
