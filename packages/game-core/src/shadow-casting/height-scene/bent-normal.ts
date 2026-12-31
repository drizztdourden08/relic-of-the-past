/* @layer bridge-wasm @kind logic */
import { BEND_ROWS } from './height-scene.constants';
import { unitNormal } from './unit-normal';

const bentNormal = (turn: ReturnType<typeof unitNormal>, rows: number): ReturnType<typeof unitNormal> => {
  if (rows >= BEND_ROWS) return turn;
  const share = (rows + 1) / (BEND_ROWS + 1);
  return unitNormal(turn.normalX * share, turn.normalY * share, 1 - share);
};

export { bentNormal };
