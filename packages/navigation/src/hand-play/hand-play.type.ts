/* @layer bridge-wasm @kind types */
import type { CrossingOrigin, GridPos, ReachState } from '@rotp/game-core';
import type { ConnectionKind, ConnectionSide } from '@rotp/game-data';

type WalkDirection = 'up' | 'down' | 'left' | 'right';

type HandExitState =
  | 'open' | 'locked-small-key' | 'locked-big-key' | 'bombable' | 'shutter' | 'switch-door' | 'trap-door'
  | 'needs-item' | 'blocked';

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

interface HandExit {
  id: string;
  kind: ConnectionKind;
  origin: CrossingOrigin;
  side: ConnectionSide | null;
  walk: WalkDirection;
  label: string;
  tile: GridPos;
  position: WorldPoint;
  standTile: GridPos | null;
  standPosition: WorldPoint | null;
  target: HandExitTarget;
  state: HandExitState;
  requirements: readonly string[];
  reachable: boolean;
  needsLedgeHop: boolean;
  steps: number | null;
  sameRoom: boolean;
}

interface HandScreenQuery {
  indoors: boolean;
  index: number;
  world: WorldPoint;
}

interface HandScreen {
  indoors: boolean;
  screenIndex: number;
  origin: WorldPoint;
  start: GridPos;
  reachable: ReachState[][];
  distances: Uint16Array;
  exits: HandExit[];
}

interface StandSpot {
  tile: GridPos;
  steps: number;
}

export type {
  HandExit, HandExitState, HandExitTarget, HandScreen, HandScreenQuery, StandSpot, WalkDirection, WorldPoint,
};
