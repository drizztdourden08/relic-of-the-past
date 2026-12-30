/* @layer bridge-wasm @kind logic */
import { COVER_SPREAD, MOST_COVER } from './cloud-cover.constants';

const coverOfDice = (dice: number): number => {
  const at = COVER_SPREAD.findIndex(([share]) => share > dice), from = COVER_SPREAD[at - 1], to = COVER_SPREAD[at];
  if (!from || !to) return MOST_COVER;
  return from[1] + (to[1] - from[1]) * ((dice - from[0]) / (to[0] - from[0]));
};

export { coverOfDice };
