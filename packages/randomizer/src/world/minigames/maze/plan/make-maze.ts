/* @layer shared-game @kind logic */
import type { Rng } from '../../../../rng';
import type { MazePlan, MazeSettings } from '../maze.type';
import { GOAL, START } from '../maze-place.constants';
import { tileAt } from '../tile-at';
import { carveMaze } from './carve-maze';
import { MOST_TRIES, WAY_SHARE } from './make-maze.constants';
import { openLoops } from './open-loops';
import { openNeighbours } from './open-neighbours';
import { rightWay } from './right-way';

const start = tileAt(...START);
const goal = tileAt(...GOAL);

const makeMaze = (cells: ReadonlySet<number>, rng: Rng, settings: Pick<MazeSettings, 'length' | 'loopPercent'>): MazePlan => {
  const { from, to, winding } = WAY_SHARE[settings.length];
  const least = Math.ceil(from * cells.size);
  const most = Math.floor(to * cells.size);
  const missOf = (length: number): number => Math.max(least - length, length - most, 0);
  let open = carveMaze(cells, rng, winding);
  let miss = missOf(rightWay(cells, open).length);
  for (let tries = 1; tries < MOST_TRIES && miss > 0; tries += 1) {
    const other = carveMaze(cells, rng, winding);
    const otherMiss = missOf(rightWay(cells, other).length);
    if (otherMiss < miss) [open, miss] = [other, otherMiss];
  }
  openLoops(cells, open, rng, { share: settings.loopPercent / 100, least });
  const way = rightWay(cells, open);
  const ends = [...cells].filter((cell) => cell !== start && cell !== goal && openNeighbours(cells, open, cell).length === 1);
  return { open, way, ends };
};

export { makeMaze };
