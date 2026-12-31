/* @layer bridge-wasm @kind logic */
import { placeDice } from '../season-land/place-dice';
import type { LeafDice } from './leaf-land.type';

const createLeafDice = (x: number, y: number): LeafDice => {
  let turn = 0;
  const next = (): number => {
    turn += 1;
    return placeDice(x, y, turn);
  };
  return { next, bell: () => (next() + next() + next() - 1.5) / 1.5 };
};

export { createLeafDice };
