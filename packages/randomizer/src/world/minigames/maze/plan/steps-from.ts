/* @layer shared-game @kind logic */
import { openNeighbours } from './open-neighbours';

const stepsFrom = (cells: ReadonlySet<number>, open: ReadonlySet<number>, first: number): ReadonlyMap<number, number> => {
  const steps = new Map<number, number>([[first, 0]]);
  for (const [cell, step] of steps) {
    for (const next of openNeighbours(cells, open, cell)) if (!steps.has(next)) steps.set(next, step + 1);
  }
  return steps;
};

export { stepsFrom };
