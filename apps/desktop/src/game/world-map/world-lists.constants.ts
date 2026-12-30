/* @layer renderer-lib @kind constants */
const LOOK_MS = 150;

const FACING_TURN: readonly number[] = [0, 180, 270, 90];

const SCREENS_PER_LINE = 8;

const SCREEN_ON_MAP = 32;

const SCREEN_PIXELS = 512;

const CELL_PIXELS = 8;

const QUARTER_NAME = / (NE|NW|SE|SW)$/;

export { CELL_PIXELS, FACING_TURN, LOOK_MS, QUARTER_NAME, SCREEN_ON_MAP, SCREEN_PIXELS, SCREENS_PER_LINE };
