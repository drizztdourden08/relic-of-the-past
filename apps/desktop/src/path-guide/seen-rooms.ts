/* @layer renderer-lib @kind logic */
import { ROOM_COUNT, ROOM_SEEN_BITS } from './path-guide.constants';

const seenRooms = (save: Uint8Array): number[] =>
  Array.from({ length: ROOM_COUNT }, (_, room) => room).filter((room) => ((save[room * 2] ?? 0) & ROOM_SEEN_BITS) !== 0);

export { seenRooms };
