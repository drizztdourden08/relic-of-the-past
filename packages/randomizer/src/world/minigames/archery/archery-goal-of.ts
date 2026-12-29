/* @layer shared-game @kind logic */
interface ArcheryGoal {
  hits: number;
  inARow: number;
}

/** A goal is named by its kind and its number, such as `hits-3` or `row-5`. */
const archeryGoalOf = (goal: string): ArcheryGoal => {
  const [kind, count] = goal.split('-');
  const needed = Number(count);
  return kind === 'row' ? { hits: 0, inARow: needed } : { hits: needed, inARow: 0 };
};

export { archeryGoalOf };
export type { ArcheryGoal };
