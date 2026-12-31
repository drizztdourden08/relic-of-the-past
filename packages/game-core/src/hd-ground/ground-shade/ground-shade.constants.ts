/* @layer bridge-wasm @kind constants */
import type { GroundShade } from './ground-shade.type';

const DAY_SHADE = 0.14;
const NIGHT_LOSS = 0.45;
const LEAST_PART = 0.38;
const PLAIN_HOUR = 10.5;
const DEGREES = Math.PI / 180;
const NO_SHADE: GroundShade = [0, 0, 0];

export { DAY_SHADE, DEGREES, LEAST_PART, NIGHT_LOSS, NO_SHADE, PLAIN_HOUR };
