/* @layer bridge-wasm @kind constants */
import type { PieceSet } from './pieces.type';

const HEARTS = { first: 80, seconds: 1.5, spread: 0.7 } as const;
const FULL_SET: PieceSet = {
  hearts: 4,
  bodies: { count: 9, first: 0, seconds: [0.7, 1.4], rest: 0.12 },
  wisps: { count: 4, first: 20, seconds: [0.7, 1.25], rest: 0.3 },
  smokes: { count: 3, first: 40, seconds: [1.3, 2.3], rest: 0.25 },
  sparks: { count: 7, first: 60, seconds: [0.7, 1.9], rest: 0.45 },
};
const SMALL_SET: PieceSet = {
  hearts: 3,
  bodies: { ...FULL_SET.bodies, count: 5 },
  wisps: { ...FULL_SET.wisps, count: 2 },
  smokes: { ...FULL_SET.smokes, count: 1 },
  sparks: { ...FULL_SET.sparks, count: 4 },
};
const PIECE_TEXELS = 2;
const LEAST_ACROSS = 0.75;
const LITTLE_FIRE = 3;
const FREE_FROM = 0.5;
const UNDER_LINE = 2.5;
const HASH = { step: 127.1, turn: 311.7, factor: 43758.5453 } as const;

export { FREE_FROM, FULL_SET, HASH, HEARTS, LEAST_ACROSS, LITTLE_FIRE, PIECE_TEXELS, SMALL_SET, UNDER_LINE };
