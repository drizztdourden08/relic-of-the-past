/* @layer shared-game @kind data */
import type { RoomPatchRecord } from '../../room-patches/room-patch.type';

const SANCTUARY_DOORWAY: RoomPatchRecord = {
  id: 'patch-sanctuary-doorway',
  name: 'Sanctuary doorway',
  screen: 'screen-103',
  pieces: [{ doorType: 0x0a, side: 'south', position: 10, collision: 'keep' }],
};

export { SANCTUARY_DOORWAY };
