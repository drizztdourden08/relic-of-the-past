/* @layer renderer-app @kind logic */
import { tilePixel } from '@rotp/navigation';
import type { HandScreen } from '@rotp/navigation';
import { CELL } from './object-kinds.constants';
import type { FoundObject, ObjectSide } from './screen-objects.type';

const objectSides = ({ origin, reachable }: HandScreen, { tile, found }: FoundObject): ObjectSide[] => {
  const { row, col } = tile;
  const middle = (found.size - CELL) / 2;
  const stands = [
    { face: 'up', at: { row: row + found.size, col: col + middle } },
    { face: 'down', at: { row: row - CELL, col: col + middle } },
    { face: 'right', at: { row: row + middle, col: col - CELL } },
    { face: 'left', at: { row: row + middle, col: col + found.size } },
  ] as const;
  return stands
    .filter(({ at }) => (reachable[at.row]?.[at.col] ?? 0) > 0)
    .map(({ face, at }) => ({ face, position: tilePixel(origin, at) }));
};

export { objectSides };
