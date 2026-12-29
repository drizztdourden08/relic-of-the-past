/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { drawRange, settingOfValues } from '../setting-pattern';
import { GOAL_BLOCK } from './goal-block.constants';
import { goalOfSeed } from './goal-of-seed';
import type { PartialOptionValues } from '../options.type';
import type { GoalPieces } from './goal.type';

const goalPiecesOfSeed = (seed: string, values: PartialOptionValues): GoalPieces | undefined => {
  const goal = goalOfSeed(seed, values);
  if (goal === undefined || !goal.conditions.includes('pieces')) return undefined;
  const { hidden, where, on_boss: onBoss, per_dungeon: perDungeon } = settingOfValues(GOAL_BLOCK, values).common;
  return {
    hidden: Math.max(goal.pieces, drawRange(createRng(`${seed}:goal:hidden`), hidden)),
    staysHome: where === 'own', onBoss, perDungeon, seed,
  };
};

export { goalPiecesOfSeed };
