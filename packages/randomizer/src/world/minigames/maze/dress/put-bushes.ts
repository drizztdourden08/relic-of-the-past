/* @layer shared-game @kind logic */
import { BUSH } from '../maze-tiles.constants';
import { openNeighbours } from '../plan/open-neighbours';
import { passageBetween } from '../plan/passage-between';
import type { BushRow } from './put-bushes.type';

const putBushes = ({ map, cells, plan, kept, end, length }: BushRow): void => {
  let cell = end;
  let from = -1;
  for (let left = length; left > 0 && !kept.has(cell); left -= 1) {
    map.set(cell, BUSH);
    const onward = openNeighbours(cells, plan.open, cell).filter((next) => next !== from);
    const [next] = onward;
    if (left === 1 || onward.length !== 1 || next === undefined) return;
    const passage = passageBetween(cell, next);
    if (kept.has(next) || kept.has(passage)) return;
    map.set(passage, BUSH);
    from = cell;
    cell = next;
  }
};

export { putBushes };
