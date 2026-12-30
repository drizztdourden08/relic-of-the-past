/* @layer bridge-wasm @kind logic */
import { pulseAt } from './pulse-at';
import { pulsesOf } from './pulses-of';
import { NO_FLASH } from './storm.constants';
import type { Flash, StormClock } from './storm.type';
import { stormDice } from './storm-dice';

const flashOf = ({ last, round }: StormClock, isGentle: boolean): Flash => {
  const strength = pulsesOf(round, isGentle).reduce((most, pulse) => Math.max(most, pulseAt(pulse, last)), 0);
  return strength < 0.004 ? NO_FLASH : { strength, side: stormDice(round, 5) * 2 - 1 };
};

export { flashOf };
