/* @layer bridge-wasm @kind constants */
import type { FireCover, FireWay } from '../real-fire.type';

const WAY_TURNS: Readonly<Record<FireWay, number>> = { up: 0, right: 1, down: 2, left: 3 };
const COVER_STEPS: Readonly<Record<FireCover, number>> = { none: 0, pot: 1, wood: 2, coals: 3, cage: 4 };
const NO_BED = [0, 0, 0, 0] as const;
const NO_SPARK = [-1, 0] as const;
const LICK_BOX = { side: 6, up: 12, down: 2 } as const;
const FIRE_FIELDS = [['a_box', 4], ['a_root', 4], ['a_shape', 4], ['a_bed', 4], ['a_hot', 4], ['a_warm', 4]] as const;
const FIRE_FLOATS = 24;
const FLOAT_BYTES = 4;
const CORNERS = 6;
const CORNER_LIST = [0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1];
const PASS_LABEL = 'real fire';
const STEPS_PER_SECOND = 20;
const CALM_PACE = 0.6;
const FULL_SIZE = 0.99;
const SMOKE_STEP = 10;
const SMOKE_LEVELS = 4;

export { CALM_PACE, CORNERS, CORNER_LIST, COVER_STEPS, FIRE_FIELDS, FIRE_FLOATS, FLOAT_BYTES, FULL_SIZE, LICK_BOX, NO_BED, NO_SPARK, PASS_LABEL, SMOKE_LEVELS, SMOKE_STEP, STEPS_PER_SECOND, WAY_TURNS };
