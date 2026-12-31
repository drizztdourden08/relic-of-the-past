/* @layer bridge-wasm @kind types */
import type { CrossingOrigin, GridPos, ReachState, WalkField, Whirlpool } from '@rotp/game-core';
import type { ConnectionKind, ConnectionSide } from '@rotp/game-data';
import type { ObstacleFinder, ObstacleView, WayBlocker } from './obstacles/obstacles.type';
import type { RoomFacts } from './room/room.type';
import type { NodeTest, WalkGround } from './routes/walk-routes.type';

type WalkDirection = 'up' | 'down' | 'left' | 'right';

type HandExitState =
  | 'open' | 'locked-small-key' | 'locked-big-key' | 'bombable' | 'shutter' | 'switch-door' | 'trap-door'
  | 'needs-item' | 'blocked' | 'closed';

interface WorldPoint {
  x: number;
  y: number;
}

interface HandExitTarget {
  screenId: string | null;
  name: string | null;
  room: number | null;
  overworld: number | null;
  palace: number | null;
}

interface HandStand {
  standTile: GridPos | null;
  standPosition: WorldPoint | null;
  standFloor: 'upper' | 'lower' | null;
  reachable: boolean;
  needsLedgeHop: boolean;
  steps: number | null;
}

interface HandExit extends HandStand {
  id: string;
  kind: ConnectionKind;
  origin: CrossingOrigin;
  side: ConnectionSide | null;
  walk: WalkDirection;
  label: string;
  tile: GridPos;
  position: WorldPoint;
  target: HandExitTarget | null;
  state: HandExitState;
  requirements: readonly string[];
  inTheWay: readonly WayBlocker[];
  opens: string | null;
  sameRoom: boolean;
  isMoved?: true;
  neverUsed?: true;
}

interface OutdoorView {
  area: number;
  eventByte: number;
  attrs: Uint8Array;
  blocks: Uint16Array;
}

interface AreaPlace {
  indoors: boolean;
  index: number;
  world: WorldPoint;
  isLarge: boolean;
}

interface HerePlace {
  screenId: string | null;
  name: string | null;
}

interface HandAreaQuery extends AreaPlace {
  entrance: number;
  cameFrom: number;
  here: HerePlace;
  field: WalkField;
  view: ObstacleView;
  room: RoomFacts | null;
  whirlpools: readonly Whirlpool[];
  outdoorsOf: (screenIndex: number) => OutdoorView | null;
}

interface HandScreen {
  indoors: boolean;
  screenIndex: number;
  origin: WorldPoint;
  base: GridPos;
  reachable: ReachState[][];
  exits: HandExit[];
}

interface HandArea {
  start: GridPos;
  screens: HandScreen[];
  ground: WalkGround;
  obstacles: ObstacleFinder;
  isBarred: NodeTest;
}

export type {
  AreaPlace, HandArea, HandAreaQuery, HandExit, HandExitState, HandExitTarget, HandScreen, HandStand, HerePlace, OutdoorView, WalkDirection, WorldPoint,
};
