/* @layer renderer-app @kind logic */
import type { HandScreen, WalkGround } from '@rotp/navigation';
import { CELL } from './object-kinds.constants';
import type { FloorObject, ObjectSide } from './screen-objects.type';

const NUDGES: readonly number[] = [0, 1, -1];

const objectSides = ({ base }: HandScreen, { routes }: WalkGround, { tile, found, floor }: FloorObject): ObjectSide[] => {
  const { row, col } = tile;
  const middle = (found.size - CELL) / 2;
  const stands = [
    { face: 'up', at: { row: row + found.size, col: col + middle }, across: 'col' },
    { face: 'down', at: { row: row - CELL, col: col + middle }, across: 'col' },
    { face: 'right', at: { row: row + middle, col: col - CELL }, across: 'row' },
    { face: 'left', at: { row: row + middle, col: col + found.size }, across: 'row' },
  ] as const;
  return stands.flatMap(({ face, at, across }) => {
    const [node] = NUDGES.flatMap((nudge) => {
      const spot = across === 'col' ? { row: at.row, col: at.col + nudge } : { row: at.row + nudge, col: at.col };
      return routes.nodeAt(base.row + spot.row, base.col + spot.col, floor) ?? [];
    });
    return node ? [{ face, position: node.at }] : [];
  });
};

export { objectSides };
