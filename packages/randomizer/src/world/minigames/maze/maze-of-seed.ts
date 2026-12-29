/* @layer shared-game @kind logic */
import { createRng } from '../../../rng';
import { clockOfWay } from './clock-of-way';
import { dressMaze } from './dress/dress-maze';
import { emptyField } from './field/empty-field';
import { mazeCells } from './field/maze-cells';
import { PERSON_MOVES } from './maze-place.constants';
import type { MazeOfSeed, MazeSettings } from './maze.type';
import { makeMaze } from './plan/make-maze';

const mazeOfSeed = (seed: string, settings: MazeSettings): MazeOfSeed => {
  const rng = createRng(`${seed}:maze-race`);
  const field = emptyField();
  const cells = mazeCells(field);
  const plan = makeMaze(cells, rng, settings);
  const { map, finds } = dressMaze({ field, cells, plan, rng, settings });
  return {
    tiles: [...map].map(([tile, value]) => ({ tile, value })),
    finds,
    moves: PERSON_MOVES,
    wayCells: plan.way.length,
    clockSteps: clockOfWay(plan.way.length, settings),
    onlyInTime: settings.onlyInTime,
    again: settings.again,
  };
};

export { mazeOfSeed };
