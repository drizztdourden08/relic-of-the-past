/* @layer bridge-wasm @kind logic */
import { leafAt } from './leaf-at';
import { STRAY } from './leaf-land.constants';
import type { LeafSpot, Scatter } from './leaf-land.type';
import { nearestTree } from './nearest-tree';

const strayLeaves = (scatter: Scatter): LeafSpot[] => {
  const { land: { width, height, trees }, find, dice: { next } } = scatter;
  return Array.from({ length: Math.floor(width * height * STRAY.perPx) }, () => [next() * width, next() * height] as const).flatMap(([x, y]) => {
    if (!find.isOpen(x, y)) return [];
    const walls = find.walls(x, y), share = walls > 1 ? STRAY.corner : walls > 0 ? STRAY.beside : STRAY.open;
    const tree = next() < share ? nearestTree(trees, x, y, Infinity) : null;
    return tree ? [leafAt(scatter, tree, x, y)] : [];
  });
};

export { strayLeaves };
