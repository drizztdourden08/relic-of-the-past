/* @layer bridge-wasm @kind logic */
import { puddleDice } from './puddle-dice';
import { PUDDLE_SHARE, ROOM } from './puddles.constants';
import type { Puddle } from './puddles.type';

const puddleInRoom = (col: number, row: number): Puddle | null => {
  if (puddleDice(col + 7, row + 2) > PUDDLE_SHARE) return null;
  return {
    x: (col + 0.2 + 0.6 * puddleDice(col, row + 5)) * ROOM.x,
    y: (row + 0.2 + 0.6 * puddleDice(col + 3, row)) * ROOM.y,
    wide: 2.6 + 13 * puddleDice(col + 11, row + 1) ** 3,
    flatness: 0.4 + 0.18 * puddleDice(col + 1, row + 9),
  };
};

export { puddleInRoom };
