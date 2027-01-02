/* @layer bridge-wasm @kind constants */
const TURN_SPREAD = 35;
const HALF_STEP = 0.5 / 2 ** 32;
const HALF_TURN = 180;
const FULL_TURN = 360;
const DEGREES = 180 / Math.PI;
const KEPT_SHARE = 0.87;
const HOURS_BACK = 48;
const STRENGTH_MINUTES = 12;
const DEGREES_A_MINUTE = 5;
const HOUR_MINUTES = 60;
const MOST_STRENGTH = 10;
const SHOWER_STEPS = 2;
const STEADY_BREEZE = { strength: 2, angle: 20 } as const;
const WAVER = { degrees: 12, slowMs: 7300, quickMs: 2900, slowShare: 0.7 } as const;
const PEAKS: readonly number[] = [0.03, 0.12, 0.2, 0.34, 0.68, 1.05, 1.36, 1.68, 2.02, 2.45, 3];
const BUSH_WIND = { always: 0.45, inGusts: 1.2 } as const;
const REST_SHARE = 0.06;
const WEAK_SECONDS = 11.5;
const STRONG_SECONDS = 4;
const STRONG_FROM = 9;
const RUN_PX = { calm: 126, perStep: 8.4 } as const;
const WAVES: readonly { share: number; rate: number }[] = [{ share: 0.8, rate: 1 }, { share: 0.13, rate: 0.62 }, { share: 0.07, rate: 2.7 }];
const WAVE_POWER = 1.6;
const BENDS: readonly { depth: number; width: number; shift: number }[] = [{ depth: 24, width: 83, shift: 0 }, { depth: 11, width: 34, shift: 1.3 }];
const LONGEST_STEP_MS = 100;
const FIRST_LENGTH = 1500;
const PHASE_ROUND = 100;
const DICE = { strength: 11, turn: 21, first: 31 } as const;
const SPREADS: readonly { until: number; from: number; to: number }[] = [
  { until: 0.7, from: 0, to: 2.5 }, { until: 0.9, from: 2.5, to: 4.5 }, { until: 0.98, from: 4.5, to: 6.5 }, { until: 1, from: 6.5, to: 10 },
];

export {
  BENDS, BUSH_WIND, DEGREES, DEGREES_A_MINUTE, DICE, FIRST_LENGTH, FULL_TURN, HALF_STEP, HALF_TURN, HOUR_MINUTES, HOURS_BACK, KEPT_SHARE, LONGEST_STEP_MS, MOST_STRENGTH, PEAKS, PHASE_ROUND,
  REST_SHARE, RUN_PX, SHOWER_STEPS, SPREADS, STEADY_BREEZE, STRENGTH_MINUTES, STRONG_FROM, STRONG_SECONDS, TURN_SPREAD, WAVE_POWER, WAVER, WAVES, WEAK_SECONDS,
};
