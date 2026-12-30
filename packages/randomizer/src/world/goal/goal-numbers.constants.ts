/* @layer shared-game @kind constants */
import type { BossWorld, GoalCondition } from './goal.type';

const GOAL_CONDITIONS: readonly GoalCondition[] = ['pieces', 'crystals', 'pendants', 'bosses', 'pedestal', 'ganon'];

const COUNTED_CONDITIONS: readonly GoalCondition[] = ['pieces', 'crystals', 'pendants', 'bosses'];

const MOST_PIECES = 90;

const NO_LIMIT = 0;

const BOSSES_IN: Readonly<Record<BossWorld, number>> = { all: 12, light: 4, dark: 8 };

const NUMBER_OF: Readonly<Partial<Record<GoalCondition, string>>> = {
  pieces: 'needed', crystals: 'crystals', pendants: 'pendants', bosses: 'bosses',
};

export { BOSSES_IN, COUNTED_CONDITIONS, GOAL_CONDITIONS, MOST_PIECES, NO_LIMIT, NUMBER_OF };
