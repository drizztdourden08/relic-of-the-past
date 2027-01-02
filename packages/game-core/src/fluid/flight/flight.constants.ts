/* @layer bridge-wasm @kind constants */
const WORLD_PX = 4096;
const ORIGIN = { x: 0, y: 0 } as const;
const CELL_PX = 16;
const CELLS = WORLD_PX / CELL_PX;
const SPOT_MARGIN_PX = 2;
const EDGE_OF_VIEW = { x: 32, y: 40 } as const;
const HIGH_SCALE = 1.8;
const LEAST_SCALE = 0.55;
const TURN_ROOM_PX = 56;
const COST = { low: 0.25, zoomed: 8, zoom: 40, cloud: 80, aside: 1.5, crossed: 4000, tight: 2 } as const;

export { CELL_PX, CELLS, COST, EDGE_OF_VIEW, HIGH_SCALE, LEAST_SCALE, ORIGIN, SPOT_MARGIN_PX, TURN_ROOM_PX, WORLD_PX };
