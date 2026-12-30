/* @layer bridge-wasm @kind constants */
import type { Flash, StormClock } from './storm.type';

const THUNDER_AT = 36;
const EARLIEST_LEAD = 26;
const NEAR_SHARE = 0.36;
const FAR_SHARE = 0.72;
const FAR_PEAK = 0.24;
const FIRST_PEAK = 0.62;
const SECOND_PEAK = 1;
const SECOND_AFTER = { least: 9, spread: 7 } as const;
const GENTLE_PEAK = 0.3;
const GENTLE_RISE = 18;
const GENTLE_FALL = 46;
const RISE = 2;
const FALL = { first: 4, second: 15, far: 12 } as const;
const NO_FLASH: Flash = { strength: 0, side: 0 };
const NEW_STORM: StormClock = { last: 0, round: 0 };

export {
  EARLIEST_LEAD, FALL, FAR_PEAK, FAR_SHARE, FIRST_PEAK, GENTLE_FALL, GENTLE_PEAK, GENTLE_RISE, NEAR_SHARE, NEW_STORM, NO_FLASH, RISE,
  SECOND_AFTER, SECOND_PEAK, THUNDER_AT,
};
