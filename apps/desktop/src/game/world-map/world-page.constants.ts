/* @layer renderer-lib @kind constants */
const WHOLE_MAP = 298;

const MAP_MIDDLE = 256;

const LAND_START = 128;

const LAND_END = 384;

const GAME_PIXELS = 16;

const DARK_AREA = 0x40;

const NO_SPOT = { x: MAP_MIDDLE, y: MAP_MIDDLE };

const PIN_REACH = 8;

const BIRD_REACH = 14;

const ACROSS_COST = 2;

const WAYS: Readonly<Record<string, readonly [number, number]>> = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] };

const PIN_COLOUR = '#e0524a';

const PIN_PARTS = 10;

const MOST_PINS = 40;

export {
  ACROSS_COST, BIRD_REACH, DARK_AREA, GAME_PIXELS, LAND_END, LAND_START, MAP_MIDDLE, MOST_PINS, NO_SPOT, PIN_COLOUR, PIN_PARTS, PIN_REACH, WAYS, WHOLE_MAP,
};
