/* @layer bridge-wasm @kind constants */
import type { RainGround } from './rain-ground.type';

const KIND = { open: 0, water: 1, upright: 2 } as const;
const LOOK_EVERY = 30;
const TILE_PX = 8;
const NO_GROUND: RainGround = { cells: new Uint8Array(1), cols: 1, rows: 1, home: [0, 0] };
const BESIDE_WINDOW = 192;

export { BESIDE_WINDOW, KIND, LOOK_EVERY, NO_GROUND, TILE_PX };
