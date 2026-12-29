/* @layer renderer-lib @kind logic */
import type { MapDoor } from '@rotp/game-data';
import { HALF_ROOM, WHOLE_ROOM } from './map-view.constants';
import type { CellPoint } from './map-view.type';

const lineBefore = (at: number): number => (at >= HALF_ROOM ? HALF_ROOM : 0);
const lineAfter = (at: number): number => (at < HALF_ROOM ? HALF_ROOM : WHOLE_ROOM);

const doorPoint = ({ side, kind, at: [x, y], warp, stairs }: MapDoor): CellPoint => {
  if (kind === 'exit' || warp || stairs) return { x: x + 1, y: y + 1 };
  if (side === 'west') return { x: lineBefore(x), y: y + 1 };
  if (side === 'east') return { x: lineAfter(x), y: y + 1 };
  return { x: x + 1, y: side === 'north' ? lineBefore(y) : lineAfter(y) };
};

export { doorPoint };
