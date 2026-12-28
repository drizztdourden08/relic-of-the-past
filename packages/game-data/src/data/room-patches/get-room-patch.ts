/* @layer shared-game @kind logic */
import type { RoomPatchRecord } from './room-patch.type';
import { ROOM_PATCHES } from './room-patches.constants';

const getRoomPatch = (id: string): RoomPatchRecord | undefined => ROOM_PATCHES.find((patch) => patch.id === id);

export { getRoomPatch };
