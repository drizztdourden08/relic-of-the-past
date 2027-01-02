/* @layer bridge-wasm @kind constants */
import type { PuddleInputs } from './puddles.type';

const ROOM = { x: 40, y: 28 } as const;
const PUDDLE_SHARE = 0.17;
const SIZES: readonly number[] = [1, 0.7, 0.48];
const LEAST_WIDE = 4;
const RIM_PX = 7.9;
const EDGE_PER_WIDE = 0.65;
const LEAST_BARE = 0.72;
const MOST_GROWN = 0.25;
const GREEN_OVER_BLUE = 1.15;
const PEBBLE_PX = 5;
const BARE_RANGE = { from: -0.04, to: 0.1, darkest: 0.04 } as const;
const BARE_AROUND: readonly (readonly [x: number, y: number])[] = [[0, 0], [4, 1], [-4, -1], [-1, 4], [1, -4]];
const SHOWN = { bare: 0.6, besidePx: 6, pixels: 44, share: 0.7 } as const;
const ROOMS_PER_NUMBER = 12;
const ROOMS_PER_STEP = 90;
const LIST_LENGTH = 92;
const COLOR_CHANNELS = 4;
const STAY_MS = 1200;
const BESIDE_WINDOW = 192;
const GROW_MS = 2500;
const OTHER_WORLD_BIT = 0x40;
const NO_DROPS = [0, 0, -1, 0] as const;
const NO_PUDDLES: PuddleInputs = { vectors: { u_puddleRooms: [0, 0, 0, 0] }, lists: { u_puddles: new Float32Array(LIST_LENGTH) } };

export {
  BARE_AROUND, BARE_RANGE, BESIDE_WINDOW, COLOR_CHANNELS, EDGE_PER_WIDE, GREEN_OVER_BLUE, GROW_MS, LEAST_BARE, LEAST_WIDE, LIST_LENGTH, MOST_GROWN, NO_DROPS, NO_PUDDLES,
  OTHER_WORLD_BIT, PEBBLE_PX, PUDDLE_SHARE, RIM_PX, ROOM, ROOMS_PER_NUMBER, ROOMS_PER_STEP, SHOWN, SIZES, STAY_MS,
};
