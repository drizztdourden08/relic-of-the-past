/* @layer bridge-wasm @kind constants */
import { LEAF_TONES } from '../leaf-land/leaf-land.constants';

const FRESH_MS = 100;
const MOST_SHINING = 1500;
const POINT_PARTS = 4;
const SHINING_SHARE = 0.42;
const SHINING_TURN = 57;
const GLOW_PX = 7;
const [VIOLET, MAGENTA, TEAL] = LEAF_TONES.darkPetals;
const PETAL_LIGHTS: ReadonlyMap<number, number> = new Map([[VIOLET, 0], [MAGENTA, 1], [TEAL, 2]]);

export { FRESH_MS, GLOW_PX, MOST_SHINING, PETAL_LIGHTS, POINT_PARTS, SHINING_SHARE, SHINING_TURN };
