/* @layer bridge-wasm @kind logic */
import type { LeafTree } from './leaf-land.type';

const nearestTree = (trees: readonly LeafTree[], x: number, y: number, reach: number): LeafTree | null =>
  trees.reduce<{ tree: LeafTree | null; far: number }>((best, tree) => {
    const far = Math.hypot(tree.x - x, tree.foot - y);
    return far < best.far ? { tree, far } : best;
  }, { tree: null, far: reach }).tree;

export { nearestTree };
