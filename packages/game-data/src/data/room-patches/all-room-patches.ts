/* @layer shared-game @kind logic */
import type { RoomPatchRecord } from './room-patch.type';
import { ROOM_PATCHES } from './room-patches.constants';

const allRoomPatches = (): readonly RoomPatchRecord[] => ROOM_PATCHES;

export { allRoomPatches };
