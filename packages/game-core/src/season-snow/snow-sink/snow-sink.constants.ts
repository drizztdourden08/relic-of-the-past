/* @layer bridge-wasm @kind constants */
const FORGET_PICTURES = 20;
const NOT_SUNK = 9999;
const LANDED_PICTURES = 10;
const MOVES = 0.05;
const FEET: readonly (readonly [x: number, y: number])[] = [[-4, 1], [0, 2], [4, 1], [-3, 4], [3, 4], [0, 5]];
const SINK_STRENGTH = 0;
const SINK = { mostDepth: 6, small: 0.5, smallMost: 1.2, most: 3.2, share: 0.36, light: 0.85, weight: 0.18, idleFrom: 14, idle: 0.9, stride: 7.5, strideWeight: 1.3, step: 0.55, full: 3, landed: 1.4, pull: 0.22, least: 0.5, foot: 3 } as const;

const LINK_KIND = 16;

export { FEET, FORGET_PICTURES, LANDED_PICTURES, LINK_KIND, MOVES, NOT_SUNK, SINK, SINK_STRENGTH };
