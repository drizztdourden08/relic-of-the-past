/* @layer renderer-app @kind constants */
import type { CheckSpot } from './screen-checks.type';

const NO_SPOT: CheckSpot = { tile: null, position: null, floor: null, reachable: null };
const FRONT_ROWS: readonly number[] = [2, 3];

export { FRONT_ROWS, NO_SPOT };
