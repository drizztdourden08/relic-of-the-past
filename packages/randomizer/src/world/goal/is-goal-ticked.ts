/* @layer shared-game @kind logic */
import type { FieldValues } from '../setting-pattern';
import type { GoalCondition } from './goal.type';

const isGoalTicked = (condition: GoalCondition) => ({ conditions }: FieldValues): boolean =>
  Array.isArray(conditions) && conditions.includes(condition);

export { isGoalTicked };
