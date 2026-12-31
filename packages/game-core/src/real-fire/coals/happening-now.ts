/* @layer bridge-wasm @kind logic */
import { SEEDS } from './coals.constants';
import type { CoalBeat, Happening } from './coals.type';
import { shareOf } from './share-of';

const happeningNow = (time: number, { every, share, wait, lasts }: CoalBeat, turn: number): Happening | null => {
  const at = Math.floor(time / every), seed = shareOf(at, turn);
  if (shareOf(at, turn + SEEDS.happens) > share) return null;
  const age = (time - at * every - wait * shareOf(at, turn + SEEDS.wait)) / lasts;
  return age >= 0 && age <= 1 ? { age, seed } : null;
};

export { happeningNow };
