/* @layer bridge-wasm @kind logic */
import { isNearRound } from './is-near-round';
import {
  EARLIEST_LEAD, FALL, FAR_PEAK, FAR_SHARE, FIRST_PEAK, GENTLE_FALL, GENTLE_PEAK, GENTLE_RISE, RISE, SECOND_AFTER, SECOND_PEAK, THUNDER_AT,
} from './storm.constants';
import type { Pulse } from './storm.type';
import { stormDice } from './storm-dice';

const pulsesOf = (round: number, isGentle: boolean): readonly Pulse[] => {
  const start = THUNDER_AT - Math.floor(stormDice(round, 2) * EARLIEST_LEAD);
  if (isNearRound(round)) {
    if (isGentle) return [{ start, peak: GENTLE_PEAK, rise: GENTLE_RISE, fall: GENTLE_FALL }];
    const second = start + SECOND_AFTER.least + Math.floor(stormDice(round, 3) * SECOND_AFTER.spread);
    return [
      { start, peak: FIRST_PEAK, rise: RISE, fall: FALL.first },
      { start: second, peak: SECOND_PEAK, rise: RISE, fall: FALL.second },
    ];
  }
  if (isGentle || stormDice(round, 4) > FAR_SHARE) return [];
  return [{ start, peak: FAR_PEAK, rise: RISE * 2, fall: FALL.far }];
};

export { pulsesOf };
