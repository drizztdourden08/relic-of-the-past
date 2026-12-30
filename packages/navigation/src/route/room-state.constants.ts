/* @layer bridge-wasm @kind constants */
const ROOM_STATE = { untouched: 0, touched: 1, found: 2 } as const;

const ONLY_STARS = '|0';
const HOLES_TURNED = '|1';

const LAYERS = 6;

const ROOM_SPAN = 64;
const BLOCK_REACH = [-1, 0, 1] as const;

export { BLOCK_REACH, HOLES_TURNED, LAYERS, ONLY_STARS, ROOM_SPAN, ROOM_STATE };
