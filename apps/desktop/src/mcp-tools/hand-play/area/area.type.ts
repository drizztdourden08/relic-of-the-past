/* @layer renderer-app @kind types */
import type { LiveTiles, Point } from '@rotp/game-core';

interface TiledQuarter {
  origin: Point;
  tiles: LiveTiles | null;
}

interface ScreenQuarter extends TiledQuarter {
  screenIndex: number;
}

interface ToolStatus {
  status: string;
  from: number;
}

export type { ScreenQuarter, TiledQuarter, ToolStatus };
