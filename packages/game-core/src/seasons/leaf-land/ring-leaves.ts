/* @layer bridge-wasm @kind logic */
import { crowdRound } from './crowd-round';
import { leafAt } from './leaf-at';
import { FULL_TURN, RING, WET_SHARE } from './leaf-land.constants';
import type { LeafSpot, LeafTree, Scatter } from './leaf-land.type';
import { spotsOf } from './spots-of';

const ringLeaves = (scatter: Scatter, tree: LeafTree): LeafSpot[] => {
  const { find, dice: { next, bell }, land } = scatter, { many, from, wide } = tree.isBig ? RING.crown : RING.shrub;
  return spotsOf(tree.isBig ? many / (1 + crowdRound(tree, land.trees) * RING.crowded) : many, () => {
    const turn = next() * FULL_TURN, far = from + (next() < 0.6 ? Math.sqrt(next()) * 0.62 : Math.abs(bell()) * 1.35) * wide;
    const x = tree.x + Math.cos(turn) * far, y = tree.foot - RING.up + Math.sin(turn) * far * RING.slant;
    return find.isOpen(x, y) || (find.isWet(x, y) && next() < WET_SHARE) ? leafAt(scatter, tree, x, y) : null;
  });
};

export { ringLeaves };
