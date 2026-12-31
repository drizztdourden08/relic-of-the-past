/* @layer bridge-wasm @kind logic */
import type { WindAir } from '../../wind-now';
import { DRAWINGS, leafDrawing, leafTone, petalTone } from '../leaf-land';
import type { LeafLand, LeafTree } from '../leaf-land';
import { addBody } from './add-body';
import { FALLING } from './leaf-bodies.constants';
import type { BodyStore, LeafDice, LeafStep } from './leaf-bodies.type';

const isNear = ({ x, foot }: LeafTree, [left, top, right, bottom]: LeafStep['seen']): boolean =>
  x > left - FALLING.reach && x < right + FALLING.reach && foot > top - FALLING.reach && foot < bottom + FALLING.below;

const oftenOf = ({ isBig }: LeafTree, { share, isSpring }: LeafStep, { peak, wave }: WindAir): number =>
  (isBig ? FALLING.crown : FALLING.shrub) * share * (isSpring ? FALLING.petals : 1) * (FALLING.calm + peak * (FALLING.perPeak + FALLING.perWave * wave));

const fallFromTrees = (store: BodyStore, land: LeafLand, step: LeafStep, { air, dice }: { air: WindAir; dice: LeafDice }): void => {
  const { isSpring, seen } = step, { next } = dice;
  for (const tree of land.trees) {
    if (!isNear(tree, seen) || (isSpring && !tree.isBlooming) || next() >= oftenOf(tree, step, air)) continue;
    const turn = next() * Math.PI * 2, far = Math.sqrt(next()) * tree.half * FALLING.spread, tone = isSpring ? petalTone(tree, land.isDark) : leafTone(tree, land.isDark, dice);
    addBody(store, {
      x: tree.x + Math.cos(turn) * far, y: tree.foot - FALLING.up + Math.sin(turn) * far * FALLING.flat, tone,
      z: tree.isBig ? FALLING.crownFrom + next() * FALLING.crownMore : FALLING.shrubFrom + next() * FALLING.shrubMore,
      drawing: isSpring ? DRAWINGS.petal * DRAWINGS.views : leafDrawing(tone, dice),
    }, dice);
  }
};

export { fallFromTrees };
