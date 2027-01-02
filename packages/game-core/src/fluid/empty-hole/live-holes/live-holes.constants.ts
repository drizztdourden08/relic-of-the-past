/* @layer bridge-wasm @kind constants */
const HIDDEN_FLOOR_ROOMS: ReadonlySet<number> = new Set([0x9c, 0x9d]);
const STEP_MS = 100;
const PICTURES_TO_SHOW = 12;
const ROOM_GRID = 16;
const CHANNEL = 31;

export { CHANNEL, HIDDEN_FLOOR_ROOMS, PICTURES_TO_SHOW, ROOM_GRID, STEP_MS };
