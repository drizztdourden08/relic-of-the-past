/* @layer renderer-lib @kind logic */
import type { PathSpot } from './path-guide.type';
import { BODY_TILES, RAISED_PEG, ROOM_FLOOR, ROOM_ROW } from './path-room.constants';
import type { PathRoom } from './path-room.type';

const standsRaised = ({ tiles }: PathRoom, { floor, row, column }: PathSpot): boolean => {
  const at = floor * ROOM_FLOOR + row * ROOM_ROW + column;
  return BODY_TILES.some((step) => tiles[at + step] === RAISED_PEG);
};

export { standsRaised };
