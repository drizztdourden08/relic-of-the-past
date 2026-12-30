/* @layer bridge-wasm @kind constants */
const ROOM_STATE = { untouched: 0, touched: 1, found: 2 } as const;

const HOLES_TURNED = '|1';

const LAYERS = 6;

export { HOLES_TURNED, LAYERS, ROOM_STATE };
