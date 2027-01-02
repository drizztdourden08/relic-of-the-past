/* @layer bridge-wasm @kind constants */
import type { CoverKind } from '../snow-land';
import type { Tone } from './snow-paint.type';

const TONES: Record<CoverKind, readonly Tone[]> = {
  snow: [[253, 252, 250], [234, 241, 250], [214, 227, 245], [186, 205, 233], [152, 175, 214], [118, 141, 188], [90, 109, 158]],
  ash: [[98, 95, 101], [84, 81, 88], [71, 68, 75], [60, 57, 64], [50, 47, 54], [41, 38, 44], [34, 31, 36]],
};
const FULL = 255;
const ONE_PIXEL = { width: 1, height: 1 } as const;
const ROWS_BELOW = 14;
const MOST_BODIES = 64;
const NOT_THERE = -10000;
const NOT_SUNK = 9999;
const LIST_CHANNELS = 4;

export { FULL, LIST_CHANNELS, MOST_BODIES, NOT_SUNK, NOT_THERE, ONE_PIXEL, ROWS_BELOW, TONES };
