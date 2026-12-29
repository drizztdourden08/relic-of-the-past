/* @layer renderer-app @kind logic */
import { FIT_LIMITS } from '../stream.constants';
import type { LeastRoom } from '../stream.type';

const roomScale = (room: LeastRoom, least: LeastRoom): number =>
  Math.min(FIT_LIMITS.most, room.width / least.width, room.height / least.height);

export { roomScale };
