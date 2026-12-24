/* @layer bridge-wasm @kind types */
import type { CrossingOrigin, GridPos, ReachState } from '@rotp/game-core';
import type { ConnectionKind, ConnectionSide } from '@rotp/game-data';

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

type StandTest = (tile: GridPos) => boolean;

type SpotTest = (at: WorldPoint) => boolean;

interface StandField {
  reaches: StandTest;
  pathTo: (tile: GridPos) => GridPos[];
}

interface OutdoorView {
  area: number;
  eventByte: number;
  attrs: Uint8Array;
  blocks: Uint16Array;
}

interface HandScreenQuery {
  indoors: boolean;
  index: number;
  world: WorldPoint;
  standTests: readonly SpotTest[];
  outdoors: OutdoorView | null;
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

interface StandAim {
  tile: GridPos;
  position: WorldPoint;
  distance: number;
}

interface StandSpot {
  tile: GridPos;
  steps: number;
}

type StandFields = Pick<HandExit, 'standTile' | 'standPosition' | 'reachable' | 'needsLedgeHop' | 'steps'>;

export type {
  HandExit, HandExitState, HandExitTarget, HandScreen, HandScreenQuery, OutdoorView, SpotTest, StandAim, StandField,
  StandFields, StandSpot, StandTest, WalkDirection, WorldPoint,
};
