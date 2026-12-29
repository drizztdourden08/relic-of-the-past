/* @layer bridge-wasm @kind logic */
import { coreNumberCall } from '../core-number-call';
import type { DevCore, Point } from '../dev-tools.type';
import {
  CELL_BYTES, CELL_PX, CELLS, DEV_FIELD_EXPORTS, DIRECTIONS, DOORWAY_FLAGS, EDGE_KINDS, FELL_FLAG, FLOOR_CELLS, GRID_SPAN, HALF_CELL_PX, HEAD_BYTES,
  NO_TARGET_NODE, NODE_AT, NODE_BYTES, SCREEN_SPAN, SWIMS_FLAG, TOP_PX,
} from './walk-field.constants';
import type { WalkEdge, WalkField, WalkFieldExports, WalkNode } from './walk-field.type';

const edgeAt = (view: DataView, node: number, direction: number): WalkEdge => {
  const kind = EDGE_KINDS[view.getUint8(node + NODE_AT.kinds + direction)] ?? 'none';
  const word = view.getUint16(node + NODE_AT.edges + direction * 2, true);
  const target = word === NO_TARGET_NODE ? null : word;
  return kind === 'room' ? { kind, to: null, room: target } : { kind, to: target, room: null };
};

const nodeReader = (view: DataView, origin: Point) => (index: number): WalkNode => {
  const base = HEAD_BYTES + index * NODE_BYTES;
  const at = { x: view.getUint16(base + NODE_AT.x, true), y: view.getUint16(base + NODE_AT.y, true) };
  const flags = view.getUint8(base + NODE_AT.flags);
  return {
    index,
    at,
    floor: view.getUint8(base + NODE_AT.floor) === 0 ? 0 : 1,
    row: Math.floor((at.y - origin.y + TOP_PX + HALF_CELL_PX) / CELL_PX),
    col: Math.floor((at.x - origin.x + HALF_CELL_PX) / CELL_PX),
    inDoorway: (flags & DOORWAY_FLAGS) !== 0,
    swims: (flags & SWIMS_FLAG) !== 0,
    fell: (flags & FELL_FLAG) !== 0,
    edges: DIRECTIONS.map((direction) => edgeAt(view, base, direction)),
  };
};

const readWalkField = (core: DevCore, isWide: boolean, exports: WalkFieldExports = DEV_FIELD_EXPORTS): WalkField | null => {
  const base = coreNumberCall(core, exports.field);
  if (base <= 0) return null;
  const { buffer, byteOffset } = core.HEAPU8;
  const head = new DataView(buffer, byteOffset + base, HEAD_BYTES);
  const count = head.getUint16(0, true);
  const origin = { x: head.getUint16(2, true), y: head.getUint16(4, true) };
  const readNode = nodeReader(new DataView(buffer, byteOffset + base, HEAD_BYTES + count * NODE_BYTES), origin);
  const grid = coreNumberCall(core, exports.grid);
  const cells = core.HEAPU8.slice(grid, grid + CELL_BYTES);
  return {
    origin,
    span: isWide ? GRID_SPAN : SCREEN_SPAN,
    nodes: Array.from({ length: count }, (_unused, index) => readNode(index)),
    cellAt: (floor, row, col) => (row < 0 || col < 0 || row >= GRID_SPAN || col >= GRID_SPAN
      ? 'out'
      : CELLS[cells[floor * FLOOR_CELLS + row * GRID_SPAN + col] ?? 1] ?? 'out'),
  };
};

export { readWalkField };
