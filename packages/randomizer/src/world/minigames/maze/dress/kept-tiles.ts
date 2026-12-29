/* @layer shared-game @kind logic */
import { itemAt } from '../../../../checked-access';
import { GUARD_PLACES } from '../maze-place.constants';
import type { MazePlan } from '../maze.type';
import { passageBetween } from '../plan/passage-between';
import { tileAt } from '../tile-at';

const keptTiles = ({ way }: MazePlan): ReadonlySet<number> => new Set([
  ...way,
  ...way.slice(1).map((cell, at) => passageBetween(itemAt(way, at), cell)),
  ...GUARD_PLACES.map(([column, row]) => tileAt(column, row)),
]);

export { keptTiles };
