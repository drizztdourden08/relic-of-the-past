/* @layer shared-game @kind logic */
import { entryOf } from '../../../checked-access';
import { clockOfWay } from './clock-of-way';
import { MAZE_CELLS, WAY_SHARE } from './plan/make-maze.constants';

const clockSecondsOfLength = (length: string, extraSeconds: number): readonly [number, number] => {
  const { from, to } = entryOf(WAY_SHARE, length);
  const secondsOf = (cells: number): number => clockOfWay(cells, { fromWay: true, extraSeconds }) - 1;
  return [secondsOf(Math.ceil(from * MAZE_CELLS)), secondsOf(Math.floor(to * MAZE_CELLS))];
};

export { clockSecondsOfLength };
