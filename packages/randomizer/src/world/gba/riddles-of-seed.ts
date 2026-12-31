/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { RIDDLE_COUNT } from './gba.constants';

const riddlesOfSeed = (seed: string, items: number, lastTeaches: boolean): readonly number[] => {
  const free = Array.from({ length: lastTeaches ? RIDDLE_COUNT - 1 : RIDDLE_COUNT }, (_unused, index) => index + 1);
  return createRng(`${seed}:gba-riddles`).shuffle(free).slice(0, items).sort((a, b) => a - b);
};

export { riddlesOfSeed };
