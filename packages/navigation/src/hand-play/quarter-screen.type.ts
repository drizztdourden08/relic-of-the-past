/* @layer bridge-wasm @kind types */
import type { GridPos } from '@rotp/game-core';
import type { WorldPoint } from './hand-play.type';
import type { ObstacleFinder } from './obstacles/obstacles.type';
import type { WalkGround } from './routes/walk-routes.type';

interface QuarterSpot {
  screenIndex: number;
  origin: WorldPoint;
  base: GridPos;
  isSplit: boolean;
  ground: WalkGround;
  obstacles: ObstacleFinder;
}

export type { QuarterSpot };
