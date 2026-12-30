/* @layer bridge-wasm @kind constants */
import type { GroundShade } from './ground-shade.type';

const DAY_SHADE = 0.14;
const NIGHT_LOSS = 0.45;
const LEAST_PART = 0.38;
const PLAIN_HOUR = 10.5;
const UNTOUCHED_AREAS: ReadonlySet<number> = new Set([0x80]);
const NO_SHADE: GroundShade = [0, 0, 0];
const DEGREES = Math.PI / 180;

export { DAY_SHADE, DEGREES, LEAST_PART, NIGHT_LOSS, NO_SHADE, PLAIN_HOUR, UNTOUCHED_AREAS };
