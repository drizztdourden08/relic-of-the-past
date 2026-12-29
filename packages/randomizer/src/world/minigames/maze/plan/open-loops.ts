/* @layer shared-game @kind logic */
import type { Rng } from '../../../../rng';
import { GOAL, START } from '../maze-place.constants';
import { tileAt } from '../tile-at';
import { neighbourCells } from './neighbour-cells';
import { passageBetween } from './passage-between';
import { stepsFrom } from './steps-from';

const goal = tileAt(...GOAL);
const start = tileAt(...START);

const closedPairs = (cells: ReadonlySet<number>, open: ReadonlySet<number>): (readonly [number, number])[] =>
  [...cells].filter((cell) => cell !== goal).flatMap((cell) => neighbourCells(cells, cell)
    .filter((next) => next > cell && next !== goal && !open.has(passageBetween(cell, next)))
    .map((next) => [cell, next] as const));

/** Opens a share of the walls, but none that would make the way shorter than `least` cells. */
const openLoops = (cells: ReadonlySet<number>, open: Set<number>, rng: Rng, { share, least }: { share: number; least: number }): void => {
  const pairs = rng.shuffle(closedPairs(cells, open)).filter(() => rng.next() < share);
  for (const [cell, next] of pairs) {
    const before = stepsFrom(cells, open, start);
    const after = stepsFrom(cells, open, goal);
    const wayThrough = (from: number, to: number): number => (before.get(from) ?? 0) + (after.get(to) ?? 0) + 2;
    if (Math.min(wayThrough(cell, next), wayThrough(next, cell)) >= least) open.add(passageBetween(cell, next));
  }
};

export { openLoops };
