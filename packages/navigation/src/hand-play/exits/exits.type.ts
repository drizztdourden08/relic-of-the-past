/* @layer bridge-wasm @kind types */
import type { CrossingOrigin, CrossingTarget, GridPos, WalkNode, Whirlpool } from '@rotp/game-core';
import type { ConnectionKind, ConnectionSide } from '@rotp/game-data';
import type { EdgeName } from '../../simulator/exit-order';
import type { SimDoor } from '../../simulation/types/interactable.type';
import type { HandExitTarget, HerePlace, OutdoorView, WalkDirection, WorldPoint } from '../hand-play.type';
import type { ObstacleFinder } from '../obstacles/obstacles.type';
import type { RoomFacts } from '../room/room.type';
import type { WalkGround, WalkWayOut } from '../routes/walk-routes.type';

interface ExitPass {
  indoors: boolean;
  screenIndex: number;
  entrance: number;
  cameFrom: number;
  here: HerePlace;
  origin: WorldPoint;
  base: GridPos;
  ground: WalkGround;
  doors: readonly SimDoor[];
  outdoors: OutdoorView | null;
  isEventPending: boolean;
  isSplit: boolean;
  obstacles: ObstacleFinder;
  room: RoomFacts | null;
  whirlpools: readonly Whirlpool[];
}

interface ExitApproach {
  stand: WalkNode;
  walk: WalkDirection;
  steps: number;
  hops: boolean;
  room: number | null;
}

type WayTest = (way: WalkWayOut) => boolean;

interface ExitSource {
  id: string;
  kind: ConnectionKind;
  origin: CrossingOrigin;
  side: ConnectionSide | null;
  walk: WalkDirection;
  label: string;
  tile: GridPos;
  target: HandExitTarget;
  sameRoom: boolean;
  fronts: readonly GridPos[];
  goals?: readonly GridPos[];
  door?: SimDoor;
  isShut?: boolean;
  opens?: string | null;
  approach: () => ExitApproach | null;
}

interface TeleportWay extends Pick<ExitSource, 'id' | 'label' | 'tile' | 'approach'> {
  target: CrossingTarget;
}

interface BorderSide {
  side: EdgeName;
  walk: WalkDirection;
  axis: 'row' | 'col';
  outer: readonly [number, number];
  seam: readonly [number, number];
}

interface BorderRun {
  side: BorderSide;
  floor: 0 | 1;
  lines: readonly [number, number];
  isSeam: boolean;
  from: number;
  to: number;
}

export type { BorderRun, BorderSide, ExitApproach, ExitPass, ExitSource, TeleportWay, WayTest };
