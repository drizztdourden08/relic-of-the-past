/* @layer bridge-wasm @kind logic */
import { ramp } from '../showers';
import { stormDice } from '../storm';
import { COVER_DICE, COVER_HOLDS, COVER_SLOT } from './cloud-cover.constants';
import { coverOfDice } from './cover-of-dice';

const openCover = (now: number): number => {
  const slot = Math.floor(now / COVER_SLOT), [here, next] = [slot, slot + 1].map((at) => coverOfDice(stormDice(at, COVER_DICE)));
  return (here ?? 0) + ((next ?? 0) - (here ?? 0)) * ramp(COVER_HOLDS, 1, now / COVER_SLOT - slot);
};

export { openCover };
