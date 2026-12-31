/* @layer bridge-wasm @kind logic */
import { HEARTS } from './pieces.constants';
import type { Life } from './pieces.type';
import { shareOf } from './share-of';

const heartLives = (count: number, seed: number, time: number): Life[] => {
  const round = HEARTS.seconds + HEARTS.spread * shareOf(HEARTS.first, seed * 91.7);
  return Array.from({ length: count }, (_, one) => {
    const own = seed * 91.7 + (HEARTS.first + one) * 7.13, at = time / round + one / count + seed * 13, turn = Math.floor(at), age = at - turn;
    return { age, seconds: age * round, pick: (which) => shareOf(turn * 0.731 + which * 3.17, own + which) };
  });
};

export { heartLives };
