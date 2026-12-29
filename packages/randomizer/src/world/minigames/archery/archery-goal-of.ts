/* @layer shared-game @kind logic */
import type { ArcheryGoal } from './archery-goal.type';

const archeryGoalOf = (goal: string): ArcheryGoal => {
  const [kind, count] = goal.split('-');
  const needed = Number(count);
  return kind === 'row' ? { hits: 0, inARow: needed } : { hits: needed, inARow: 0 };
};

export { archeryGoalOf };
