/* @layer bridge-wasm @kind types */
import type { Point } from '../dev-tools.type';

type WalkEdgeKind = 'none' | 'step' | 'hop' | 'stairs' | 'door' | 'room' | 'pit' | 'edge' | 'warp' | 'other' | 'leave';

type WalkCell =
  | 'free' | 'out' | 'wall' | 'pit' | 'deep-water' | 'ledge' | 'warp' | 'slope' | 'doorway' | 'water' | 'stairs' | 'void';

type WalkFloor = 0 | 1;

interface WalkEdge {
  kind: WalkEdgeKind;
  to: number | null;
  room: number | null;
}

interface WalkNode {
  index: number;
  at: Point;
  floor: WalkFloor;
  row: number;
  col: number;
  inDoorway: boolean;
  swims: boolean;
  fell: boolean;
  edges: readonly WalkEdge[];
}

interface WalkField {
  origin: Point;
  span: number;
  nodes: readonly WalkNode[];
  cellAt: (floor: WalkFloor, row: number, col: number) => WalkCell;
}

/** The core exports a field is read through; each has its own gate. */
interface WalkFieldExports {
  field: string;
  grid: string;
}

export type { WalkCell, WalkEdge, WalkEdgeKind, WalkField, WalkFieldExports, WalkFloor, WalkNode };
