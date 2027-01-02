/* @layer bridge-wasm @kind constants */
import type { CoverKind } from '../snow-land';

const GROWS_HOURS = 3.5;
const MELTS_HOURS = 10;
const FIRST_FALL = { grows: 0.3, fades: 0.6 } as const;
const LEAST_AMOUNT = 0.02;
const FRAME_MS = 1000 / 60;
const MOST_TICKS = 4;
const TICK_SLACK = 0.1;
const OVAL_REACH = 8;
const SEATED_HOSTS: ReadonlySet<number> = new Set([0xb8]);
const UNDER_NO_SNOW = -100_000;
const LOWEST_SUN = 18;
const DEGREES = 180 / Math.PI;
const DEPTH_GROWS = { power: 1.6, over: 1.12 } as const;
const STILL_FALL: Record<CoverKind, number> = { snow: 0.3, ash: 0.6 };
const RAIN = { stops: 10, wets: 0.05 } as const;
const COLD = { from: 0.4, to: 0.6 } as const;

export { COLD, DEGREES, DEPTH_GROWS, FIRST_FALL, FRAME_MS, GROWS_HOURS, LEAST_AMOUNT, LOWEST_SUN, MELTS_HOURS, MOST_TICKS, OVAL_REACH, RAIN, SEATED_HOSTS, STILL_FALL, TICK_SLACK, UNDER_NO_SNOW };
