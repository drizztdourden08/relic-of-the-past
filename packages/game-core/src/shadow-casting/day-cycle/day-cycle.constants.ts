/* @layer bridge-wasm @kind constants */
const HOURS = 24;
const SUNRISE = 6;
const SUNSET = 20;
const SUN_PATH = { from: 332, turn: -137, lowest: 14, highest: 64 };
const MOON_PATH = { from: 326, turn: -120, lowest: 34, highest: 60 };
const AFTERGLOW = 0.95;
const HORIZON_SHARE = 0.06;
const ANGLE_STEP = 0.5;
const FIRST_HOUR = 8;
const MINUTE_MS = 60_000;
const LONGEST_CLOCK_STEP_MS = 250;
const DUSK_HOURS = { darkFrom: 21.2, darkUntil: 4.8, change: 2 };

export {
  AFTERGLOW, ANGLE_STEP, DUSK_HOURS, FIRST_HOUR, HORIZON_SHARE, HOURS, LONGEST_CLOCK_STEP_MS,
  MINUTE_MS, MOON_PATH, SUNRISE, SUNSET, SUN_PATH,
};
