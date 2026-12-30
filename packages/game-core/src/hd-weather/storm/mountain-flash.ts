/* @layer bridge-wasm @kind logic */
import { pulseAt } from './pulse-at';
import { NO_FLASH } from './storm.constants';
import type { Flash, StormClock } from './storm.type';
import { stormDice } from './storm-dice';
import { GENTLE_MOUNTAIN_PULSES, MOUNTAIN_PULSES, THUNDER_AREAS } from './thunder-mountain.constants';

const mountainFlash = ({ last, round }: StormClock, area: number, isGentle: boolean): Flash => {
  if (!THUNDER_AREAS.has(area)) return NO_FLASH;
  const pulses = isGentle ? GENTLE_MOUNTAIN_PULSES : MOUNTAIN_PULSES;
  const strength = pulses.reduce((most, pulse) => Math.max(most, pulseAt(pulse, last)), 0);
  return strength < 0.004 ? NO_FLASH : { strength, side: stormDice(round, 5) * 2 - 1 };
};

export { mountainFlash };
