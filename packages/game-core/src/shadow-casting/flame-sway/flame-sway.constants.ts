/* @layer bridge-wasm @kind constants */
import type { FlameNow, SlowWave, Sway } from './flame-sway.type';

const WAVES = {
  x: [{ seconds: 4.7, share: 0.6 }, { seconds: 2.9, share: 0.28 }, { seconds: 1.7, share: 0.12 }],
  y: [{ seconds: 5.1, share: 0.6 }, { seconds: 3.3, share: 0.28 }, { seconds: 1.9, share: 0.12 }],
  reach: [{ seconds: 3.9, share: 0.65 }, { seconds: 2.3, share: 0.35 }],
  strength: [{ seconds: 3.1, share: 0.55 }, { seconds: 2.1, share: 0.3 }, { seconds: 1.5, share: 0.15 }],
} as const satisfies Record<keyof Sway, readonly SlowWave[]>;
const SWAY_PX = { x: 2.8, y: 1.5 } as const;
const BREATH = { reach: 0.055, strength: 0.07 } as const;
const DIP = { every: 11, lasts: 0.9, depth: 0.09 } as const;
const PACE = { least: 0.9, spread: 0.2 } as const;
const WINDOW_SHARE = 0.85;
const COAL_LIGHT = { least: 0.84, breath: 0.12 } as const;
const PANE_SHARE = 0.4;
const CALM: Sway = { x: 0, y: 0, reach: 1, strength: 1 };
const NO_FLAME: FlameNow = { amount: 0, time: 0 };
const FLAME_HUES = { from: 12, to: 37, least: 0.4 } as const;
const HUE_STEP = 60;
const LONGEST_FLAME_STEP_MS = 100;
const SEED = { start: 7, factor: 31, range: 9973 } as const;

export { BREATH, CALM, COAL_LIGHT, DIP, FLAME_HUES, HUE_STEP, LONGEST_FLAME_STEP_MS, NO_FLAME, PACE, PANE_SHARE, SEED, SWAY_PX, WAVES, WINDOW_SHARE };
