/* @layer shared-game @kind logic */
import { itemAt } from '../../../../checked-access';
import type { Rng } from '../../../../rng';
import { GOAL, GUARD_PLACES } from '../maze-place.constants';
import { tileAt } from '../tile-at';
import { neighbourCells } from './neighbour-cells';
import { passageBetween } from './passage-between';

const goal = tileAt(...GOAL);
const guardPassages = GUARD_PLACES.map(([column, row]) => tileAt(column, row));

const carveMaze = (cells: ReadonlySet<number>, rng: Rng, winding: number): Set<number> => {
  const open = new Set<number>(guardPassages.filter((tile) => !cells.has(tile)));
  const seen = new Set<number>([goal]);
  const growing = [goal];
  while (growing.length > 0) {
    const at = rng.next() < winding ? growing.length - 1 : rng.int(growing.length);
    const cell = itemAt(growing, at);
    const free = neighbourCells(cells, cell).filter((next) => !seen.has(next));
    const isDone = free.length === 0 || (cell === goal && seen.size > 1);
    if (isDone) {
      growing.splice(at, 1);
      continue;
    }
    const next = itemAt(free, rng.int(free.length));
    seen.add(next);
    open.add(passageBetween(cell, next));
    growing.push(next);
  }
  return open;
};

export { carveMaze };
