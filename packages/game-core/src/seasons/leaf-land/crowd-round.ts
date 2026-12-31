/* @layer bridge-wasm @kind logic */
import { RING } from './leaf-land.constants';
import type { LeafTree } from './leaf-land.type';

const crowdRound = (tree: LeafTree, trees: readonly LeafTree[]): number =>
  trees.filter((other) => other !== tree && other.isBig && Math.hypot(other.x - tree.x, other.foot - tree.foot) < RING.near).length;

export { crowdRound };
