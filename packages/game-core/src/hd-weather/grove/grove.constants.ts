/* @layer bridge-wasm @kind constants */
import type { GroveNow, Shaft } from './grove.type';

const GROVE_AREA = 0x80;
const GROVE_RIGHT = 256;
const WOODS_AREA = 0;
const FIRST_SCENE_STEP = 2;
const GATHER_PER_MS = 1 / 6500;
const SPREAD_PER_MS = 1 / 2600;
const RELIC_PER_MS = 1 / 900;
const GENTLE_GATHER = 0.5;
const SWORD_PLACE = [120, 140] as const;
const SLANT = [0.42, 1] as const;
const SHAFTS: readonly Shaft[] = [
  [120, 151, 27, 2.1, 0.4, 1, 0.2],
  [52, 104, 19, 0.8, 4.4, 0.8, 1],
  [196, 186, 20, 0.62, 5.2, 0.9, 1],
  [26, 196, 27, 0.95, 0.9, 0.7, 0.6],
  [252, 92, 21, 0.62, 2.6, 1, 0.6],
  [88, 240, 22, 0.95, 5.8, 0.8, 1],
  [-40, 110, 28, 0.95, 2.2, 0.7, 0.4],
  [-52, 236, 24, 0.8, 4.9, 0.8, 0.3],
  [290, 170, 30, 0.8, 0.2, 0.8, 0.4],
  [214, 262, 20, 0.75, 1.2, 0.9, 0.8],
  [326, 262, 24, 0.85, 3.4, 0.8, 0.3],
  [142, 330, 26, 0.9, 2.9, 0.9, 0.5],
  [44, 322, 20, 0.8, 1.5, 1, 0.4],
  [222, 362, 26, 0.9, 4.1, 0.8, 0.4],
  [98, 420, 24, 0.85, 0.7, 0.9, 0.3],
  [-24, 384, 26, 0.9, 1.1, 0.8, 0.2],
  [180, 470, 24, 0.85, 5.0, 0.9, 0.2],
  [306, 400, 28, 0.95, 2.4, 0.8, 0.2],
];
const SHAFT_LISTS = {
  u_shafts: Float32Array.from(SHAFTS.flatMap(([x, y, halfWidth, strength]) => [x, y, halfWidth, strength])),
  u_ways: Float32Array.from(SHAFTS.flatMap(([, , , , phase, pace, pull]) => [phase, pace, pull, 0])),
};
const NO_GROVE: GroveNow = { grove: 0, gather: 0, relic: 0, gleam: 0, night: 0, colors: 0 };

export {
  FIRST_SCENE_STEP, GATHER_PER_MS, GENTLE_GATHER, GROVE_AREA, GROVE_RIGHT, NO_GROVE, RELIC_PER_MS, SHAFT_LISTS, SLANT, SPREAD_PER_MS, SWORD_PLACE, WOODS_AREA,
};
