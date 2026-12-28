/* @layer bridge-wasm @kind types */
import type { GridPos, WalkFloor } from '@rotp/game-core';
import type { WorldPoint } from '../hand-play.type';
import type { WalkGround } from '../routes/walk-routes.type';

interface WayBlocker {
  kind: string;
  position: WorldPoint;
  needs: string | null;
  has: boolean | null;
  opens: string | null;
}

interface TileThing {
  floor: WalkFloor;
  tile: GridPos;
  rows: number;
  cols: number;
  blocker: WayBlocker;
}

interface ObstacleView {
  isSolid: (floor: WalkFloor, row: number, col: number) => boolean;
  things: readonly TileThing[];
}

interface ObstacleQuery extends ObstacleView {
  ground: WalkGround;
}

type ObstacleFinder = (goals: readonly GridPos[]) => WayBlocker[] | null;

interface CellEntry {
  cost: number;
  blockers: readonly WayBlocker[];
}

interface CellRoutes {
  costs: number[];
  parents: Int32Array;
}

type CellTest = (floor: WalkFloor, row: number, col: number) => CellEntry | null;

export type { CellEntry, CellRoutes, CellTest, ObstacleFinder, ObstacleQuery, ObstacleView, TileThing, WayBlocker };
