/* @layer shared-game @kind logic */
import { itemAt } from '../../../../checked-access';
import { GOAL, START } from '../maze-place.constants';
import { tileAt } from '../tile-at';
import { openNeighbours } from './open-neighbours';
import { stepsFrom } from './steps-from';

const rightWay = (cells: ReadonlySet<number>, open: ReadonlySet<number>): readonly number[] => {
  const left = stepsFrom(cells, open, tileAt(...GOAL));
  const way = [tileAt(...START)];
  for (let step = (left.get(itemAt(way, 0)) ?? 0) - 1; step >= 0; step -= 1) {
    const next = openNeighbours(cells, open, itemAt(way, way.length - 1)).find((cell) => left.get(cell) === step);
    if (next !== undefined) way.push(next);
  }
  return way;
};

export { rightWay };
