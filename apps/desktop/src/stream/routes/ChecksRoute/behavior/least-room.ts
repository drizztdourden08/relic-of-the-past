/* @layer renderer-app @kind logic */
import type { LeastRoom } from '../../../stream.type';
import { CHECKS_ROOM } from '../ChecksRoute.constants';

const leastRoom = (rows: number, withAreas: boolean): LeastRoom => ({
  width: CHECKS_ROOM.width,
  height: CHECKS_ROOM.count + rows * CHECKS_ROOM.row + (withAreas ? CHECKS_ROOM.areas : 0),
});

export { leastRoom };
