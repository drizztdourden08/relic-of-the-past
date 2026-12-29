/* @layer bridge-wasm @kind constants */
import type { WalkCell, WalkEdgeKind } from './walk-field.type';

const HEAD_BYTES = 8;
const NODE_BYTES = 20;
const DIRECTIONS: readonly number[] = [0, 1, 2, 3];
const NODE_AT = { x: 0, y: 2, floor: 4, flags: 5, edges: 8, kinds: 16 } as const;
const DOORWAY_FLAGS = 3;
const SWIMS_FLAG = 4;
const FELL_FLAG = 8;
const NO_TARGET_NODE = 0xffff;

const GRID_SPAN = 128;
const FLOOR_CELLS = GRID_SPAN * GRID_SPAN;
const CELL_BYTES = FLOOR_CELLS * 2;
const SCREEN_SPAN = 64;
const CELL_PX = 8;
const HALF_CELL_PX = 4;
const TOP_PX = 8;

const EDGE_KINDS: Readonly<Record<number, WalkEdgeKind>> = {
  1: 'step', 2: 'hop', 3: 'stairs', 4: 'door', 8: 'room', 9: 'pit', 10: 'edge', 11: 'warp', 12: 'other', 13: 'leave',
};

const CELLS: readonly WalkCell[] = [
  'free', 'out', 'wall', 'pit', 'deep-water', 'ledge', 'warp', 'slope', 'doorway', 'water', 'stairs', 'void',
];

const DEV_FIELD_EXPORTS = { field: 'WasmDevWalkField', grid: 'WasmDevWalkGrid' } as const;

export {
  CELL_BYTES, CELL_PX, CELLS, DEV_FIELD_EXPORTS, DIRECTIONS, DOORWAY_FLAGS, EDGE_KINDS, FELL_FLAG, FLOOR_CELLS, GRID_SPAN, HALF_CELL_PX, HEAD_BYTES,
  NO_TARGET_NODE, NODE_AT, NODE_BYTES, SCREEN_SPAN, SWIMS_FLAG, TOP_PX,
};
