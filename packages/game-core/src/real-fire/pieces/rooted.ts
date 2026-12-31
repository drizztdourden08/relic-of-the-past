/* @layer bridge-wasm @kind logic */
import { FREE_FROM, UNDER_LINE } from './pieces.constants';
import type { Piece, PieceFire } from './pieces.type';

const rooted = ([x, y, across, along, ...look]: Piece, { tall, below, size }: PieceFire): Piece => {
  if (below === 0) return [x, y, across, along, ...look];
  const free = Math.min(1, Math.max(0, y / (tall * FREE_FROM * size))) ** 2, up = y + below * size;
  const top = up + along, foot = (up - along) * free - UNDER_LINE * (1 - free) * size;
  return [x, (top + foot) / 2, across, (top - foot) / 2, ...look];
};

export { rooted };
