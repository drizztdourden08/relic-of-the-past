/* @layer bridge-wasm @kind logic */
import { ramp } from '../showers';
import type { Shower } from '../showers';
import { stormDice } from '../storm';
import { AFTER_SHOWER, BEFORE_SHOWER, SHOWER_COVER, SHOWER_DICE, STORMY_BOLTS } from './cloud-cover.constants';

const showerCover = ({ number, start, end, boltShare }: Shower, now: number): { cover: number; share: number } => ({
  cover: boltShare > STORMY_BOLTS ? SHOWER_COVER.storm : SHOWER_COVER.least + SHOWER_COVER.more * stormDice(number, SHOWER_DICE),
  share: ramp(start - BEFORE_SHOWER, start, now) * (1 - ramp(end, end + AFTER_SHOWER, now)),
});

export { showerCover };
