/* @layer shared-game @kind logic */
import type { Rng } from '../../../rng';
import type { WinSetting } from '../minigame.type';

const surePlaces = (rng: Rng, { items, places: [from, to] }: WinSetting): readonly number[] => {
  const last = Math.max(to, from + items - 1);
  const free = Array.from({ length: last - from + 1 }, (_unused, step) => from + step);
  return rng.shuffle(free).slice(0, items).sort((a, b) => a - b);
};

export { surePlaces };
