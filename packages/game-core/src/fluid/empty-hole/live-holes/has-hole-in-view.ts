/* @layer bridge-wasm @kind logic */
import { ROOM_TILES, TILE } from '../hole-mask';
import type { HoleRoom } from '../hole-mask';
import type { RoomView } from './live-holes.type';

const cellSpan = (from: number, length: number): readonly [first: number, last: number] => [Math.max(0, Math.floor(from / TILE)), Math.min(ROOM_TILES - 1, Math.floor((from + length - 1) / TILE))];

const hasHoleInView = ({ cells }: HoleRoom, { left, top, width, height }: RoomView): boolean => {
  const [west, east] = cellSpan(left, width), [north, south] = cellSpan(top, height);
  for (let row = north; row <= south; row += 1) {
    for (let column = west; column <= east; column += 1) if (cells[row * ROOM_TILES + column]) return true;
  }
  return false;
};

export { hasHoleInView };
