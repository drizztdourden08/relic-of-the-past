/* @layer bridge-wasm @kind constants */
import type { PuddleInputs } from './puddles.type';

const ROOM = { x: 40, y: 28 } as const;
const PUDDLE_SHARE = 0.17;
const RIM_PX = 7.9;
const EDGE_PER_WIDE = 0.65;
const LEAST_BARE = 0.72;
const BARE_RANGE = { from: -0.04, to: 0.1, darkest: 0.04 } as const;
const BARE_AROUND: readonly (readonly [x: number, y: number])[] = [[0, 0], [4, 1], [-4, -1], [-1, 4], [1, -4]];
const BITS_PER_NUMBER = 24;
const LIST_LENGTH = 48;
const COLOR_CHANNELS = 4;
const NO_PUDDLES: PuddleInputs = { vectors: { u_puddleRooms: [0, 0, 0, 0] }, lists: { u_puddles: new Float32Array(LIST_LENGTH) } };

export {
  BARE_AROUND, BARE_RANGE, BITS_PER_NUMBER, COLOR_CHANNELS, EDGE_PER_WIDE, LEAST_BARE, LIST_LENGTH, NO_PUDDLES, PUDDLE_SHARE, RIM_PX, ROOM,
};
