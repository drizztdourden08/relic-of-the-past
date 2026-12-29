/* @layer shared-game @kind constants */
import { MAP_SCREEN_CELLS } from '../../data';

const FIRST_CHEST_BIT = 0x10;

const FIRST_DOOR_BIT = 0x8000;

const FIRST_QUARTER_BIT = 8;

const QUARTER_CELLS = MAP_SCREEN_CELLS / 2;

const QUARTER_LINES: readonly number[] = Array.from({ length: QUARTER_CELLS }, (_, line) => line);

const FLOOR_SIGNS = /[ulbt]/g;

const PIT_SIGN = 'o';

const SHAPE_SIGN = 's';

export { FIRST_CHEST_BIT, FIRST_DOOR_BIT, FIRST_QUARTER_BIT, FLOOR_SIGNS, PIT_SIGN, QUARTER_CELLS, QUARTER_LINES, SHAPE_SIGN };
