/* @layer renderer-app @kind types */
import type { GridPos, Point } from '@rotp/game-core';

interface PlacedItem {
  tile: GridPos;
  unreachable?: boolean;
}

interface CheckSpot {
  tile: GridPos | null;
  position: Point | null;
  floor: 'upper' | 'lower' | null;
  reachable: boolean | null;
}

export type { CheckSpot, PlacedItem };
