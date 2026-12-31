/* @layer bridge-wasm @kind logic */
import { crowdRound } from './crowd-round';
import { leafAt } from './leaf-at';
import { FULL_TURN, HEAP } from './leaf-land.constants';
import type { LeafSpot, LeafTree, Scatter } from './leaf-land.type';
import { spotsOf } from './spots-of';

const heapLeaves = (scatter: Scatter, tree: LeafTree): LeafSpot[] => {
  const { find, dice: { next }, land } = scatter;
  if (!tree.isBig) return [];
  return spotsOf(HEAP.many / (1 + crowdRound(tree, land.trees) * HEAP.crowded), () => {
    const turn = next() * FULL_TURN, far = HEAP.from + next() * next() * HEAP.wide;
    const x = tree.x + Math.cos(turn) * far, y = tree.foot - HEAP.up + Math.sin(turn) * far * HEAP.slant;
    const isHidden = y - 1 < (land.foot[find.cellAt(x, y)] ?? 0) - HEAP.hiddenPx && next() < HEAP.hiddenShare;
    return !isHidden && find.isOpen(x, y) ? leafAt(scatter, tree, x, y) : null;
  });
};

export { heapLeaves };
