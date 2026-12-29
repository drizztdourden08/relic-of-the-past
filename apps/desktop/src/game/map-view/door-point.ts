/* @layer renderer-lib @kind logic */
import type { MapDoor } from '@rotp/game-data';
import type { CellPoint } from './map-view.type';

const HALF = 32;
const WHOLE = 64;

const lineBefore = (at: number): number => (at >= HALF ? HALF : 0);
const lineAfter = (at: number): number => (at < HALF ? HALF : WHOLE);

const doorPoint = ({ side, kind, at: [x, y], warp, stairs }: MapDoor): CellPoint => {
  if (kind === 'exit' || warp || stairs) return { x: x + 1, y: y + 1 };
  if (side === 'west') return { x: lineBefore(x), y: y + 1 };
  if (side === 'east') return { x: lineAfter(x), y: y + 1 };
  return { x: x + 1, y: side === 'north' ? lineBefore(y) : lineAfter(y) };
};

export { doorPoint };
