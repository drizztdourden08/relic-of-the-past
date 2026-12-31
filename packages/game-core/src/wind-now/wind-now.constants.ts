/* @layer bridge-wasm @kind constants */
import type { WindState } from './wind-now.type';

const TURN_DEGREES = 35;
const KEEPS = 0.87;
const LOOKBACK_HOURS = 48;
const STRENGTH_MINUTES = 12;
const DEGREES_A_MINUTE = 5;
const WAVER_DEGREES = 12;
const PEAKS = [0.03, 0.12, 0.2, 0.33, 0.55, 0.8, 1.1, 1.45, 1.9, 2.45, 3.1] as const;
const WEAK_SECONDS = 11.5;
const STRONG_SECONDS = 4;
const RUN_PX = 4.2;
const RUN_MORE = 0.28;
const PICTURES_A_SECOND = 60;
const SHOWER_MORE = 2;
const STRONGEST = 10;
const HALF_TURN = 180;
const FULL_TURN = 360;
const DEGREES = Math.PI / HALF_TURN;
const SHARES = { second: 0.62, third: 2.7 } as const;
const TURNS = { strength: 11, turn: 21, start: 31 } as const;
const PHASE_ROUND = 100;
const LONGEST_MS = 100;
const NO_WIND: WindState = { strength: 0, angle: 0, way: [1, 0], peak: 0, length: 1500, phases: [0, 0, 0], middle: [0, 0], time: -1 };
const WIND_SEED = 7;
const HOURS_A_DAY = 24;
const MS_A_MINUTE = 60000;

export {
  DEGREES, DEGREES_A_MINUTE, FULL_TURN, HALF_TURN, HOURS_A_DAY, KEEPS, LONGEST_MS, LOOKBACK_HOURS, MS_A_MINUTE, NO_WIND, PEAKS, PHASE_ROUND, PICTURES_A_SECOND,
  RUN_MORE, RUN_PX, SHARES, SHOWER_MORE, STRENGTH_MINUTES, STRONG_SECONDS, STRONGEST, TURN_DEGREES, TURNS, WAVER_DEGREES, WEAK_SECONDS, WIND_SEED,
};
