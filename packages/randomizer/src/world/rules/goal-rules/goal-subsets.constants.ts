/* @layer shared-game @kind constants */
import { GOAL_CONDITIONS } from '../../goal/goal-numbers.constants';
import type { GoalCondition } from '../../goal/goal.type';

const GOAL_SUBSETS: readonly (readonly GoalCondition[])[] = Array.from({ length: 2 ** GOAL_CONDITIONS.length - 1 }, (_, index) =>
  GOAL_CONDITIONS.filter((_condition, bit) => ((index + 1) & (1 << bit)) !== 0));

export { GOAL_SUBSETS };
