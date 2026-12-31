/* @layer bridge-wasm @kind logic */
import { placeDice } from '../season-land/place-dice';
import { leafAt } from './leaf-at';
import { DRIFT } from './leaf-land.constants';
import type { LeafSpot, Scatter } from './leaf-land.type';
import { nearestTree } from './nearest-tree';

const edgeDrifts = (scatter: Scatter): LeafSpot[] => {
  const { land: { width, height, trees }, find, dice } = scatter;
  return Array.from({ length: width * height }, (_, cell) => cell).flatMap((cell) => {
    const x = cell % width, y = Math.floor(cell / width), row = DRIFT.rows.find(({ away }) => find.isEdge(x, y + away));
    if (!row || !find.isOpen(x, y)) return [];
    const patch = placeDice(x >> DRIFT.cellX, y >> DRIFT.cellY, DRIFT.turn);
    if (dice.next() >= row.share * Math.max(0, patch * DRIFT.gain - DRIFT.less)) return [];
    const tree = nearestTree(trees, x, y, DRIFT.reach);
    return tree ? [leafAt(scatter, tree, x, y)] : [];
  });
};

export { edgeDrifts };
