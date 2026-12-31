/* @layer renderer-app @kind logic */
import type { RoomAddress } from './room-seed.type';

const isSameRoom = (left: RoomAddress, right: RoomAddress): boolean =>
  left.serverUrl === right.serverUrl && left.slotName === right.slotName;

export { isSameRoom };
