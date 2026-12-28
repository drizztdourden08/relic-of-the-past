/* @layer bridge-wasm @kind types */
import type { WalkEdge, WalkEdgeKind, WalkField, WalkFloor, WalkNode } from '@rotp/game-core';
import type { WalkDirection, WorldPoint } from '../hand-play.type';

interface WalkStep {
  from: WalkNode;
  to: WalkNode;
  walk: WalkDirection;
  kind: WalkEdgeKind;
}

interface WalkWayOut {
  node: WalkNode;
  walk: WalkDirection;
  edge: WalkEdge;
}

interface WalkRoutes {
  costOf: (node: WalkNode) => number;
  pathTo: (node: WalkNode) => WalkStep[];
  nodeAt: (row: number, col: number, floor?: WalkFloor) => WalkNode | null;
}

interface WalkGround {
  origin: WorldPoint;
  span: number;
  field: WalkField;
  routes: WalkRoutes;
  waysOut: readonly WalkWayOut[];
}

type NodeTest = (node: WalkNode) => boolean;

type NodeFinder = (row: number, col: number, floor: WalkFloor) => WalkNode | null;

interface RouteCosts {
  costs: number[];
  steps: (WalkStep | undefined)[];
}

interface NearNode {
  node: WalkNode;
  distance: number;
}

export type { NearNode, NodeFinder, NodeTest, RouteCosts, WalkGround, WalkRoutes, WalkStep, WalkWayOut };
