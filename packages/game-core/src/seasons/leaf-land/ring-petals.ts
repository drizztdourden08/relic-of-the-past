/* @layer bridge-wasm @kind logic */
import { DRAWINGS, FULL_TURN, PETAL_RING } from './leaf-land.constants';
import type { LeafSpot, LeafTree, Scatter } from './leaf-land.type';
import { petalTone } from './petal-tone';
import { spotsOf } from './spots-of';

const ringPetals = ({ land, find, dice }: Scatter, tree: LeafTree): LeafSpot[] => {
  if (!tree.isBlooming) return [];
  return spotsOf(PETAL_RING.many, () => {
    const turn = dice.next() * FULL_TURN, far = PETAL_RING.from + Math.sqrt(dice.next()) * PETAL_RING.wide;
    const x = tree.x + Math.cos(turn) * far, y = tree.foot - PETAL_RING.up + Math.sin(turn) * far * PETAL_RING.slant;
    return find.isOpen(x, y) ? [x, y, petalTone(tree, land.isDark), DRAWINGS.petal * DRAWINGS.views + Math.floor(dice.next() * 2)] : null;
  });
};

export { ringPetals };
