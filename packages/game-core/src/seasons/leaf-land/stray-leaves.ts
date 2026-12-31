/* @layer bridge-wasm @kind logic */
import { leafAt } from './leaf-at';
import { STRAY } from './leaf-land.constants';
import type { LeafSpot, Scatter } from './leaf-land.type';
import { nearestTree } from './nearest-tree';

const strayLeaves = (scatter: Scatter): LeafSpot[] => {
  const { land: { width, height, trees }, find, dice: { next } } = scatter;
  return Array.from({ length: Math.floor(width * height * STRAY.perPx) }, () => [next() * width, next() * height] as const).flatMap(([x, y]) => {
    if (!find.isOpen(x, y)) return [];
    const share = STRAY.shares[Math.min(find.walls(x, y), STRAY.shares.length - 1)] ?? 0;
    const tree = next() < share ? nearestTree(trees, x, y, Infinity) : null;
    return tree ? [leafAt(scatter, tree, x, y)] : [];
  });
};

export { strayLeaves };
