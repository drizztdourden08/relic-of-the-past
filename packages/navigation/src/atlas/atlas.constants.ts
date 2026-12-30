/* @layer bridge-wasm @kind constants */
const CELL_PX = 8;

const CELL_MARK = { none: ' ', walk: '.', swim: '~', doorway: 'd' } as const;

const WORLD_CELLS = 512;
const LIGHT_WORLD_AREAS = 0x40;
const WORLD_AREAS = 0x80;
const NO_PALACE = 255;
const LANDINGS = 16;

const STEP_COST = 1;
const SWIM_COST = 2;
const JUMP_COST = 8;
const BORDER_COST = 8;
const BORDER_REACH = 5;
const DOOR_STEP_DEPTH = 4;

const STEPS = [[-1, 0], [1, 0], [0, -1], [0, 1]] as const;

const BODY = [[0, 0], [0, 1], [-1, 0], [-1, 1]] as const;

export {
  BODY, BORDER_COST, BORDER_REACH, CELL_MARK, CELL_PX, DOOR_STEP_DEPTH, JUMP_COST, LANDINGS, LIGHT_WORLD_AREAS, NO_PALACE, STEPS, STEP_COST, SWIM_COST,
  WORLD_AREAS, WORLD_CELLS,
};
