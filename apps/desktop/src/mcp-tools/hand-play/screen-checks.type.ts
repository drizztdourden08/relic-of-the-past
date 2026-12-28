/* @layer renderer-app @kind types */
import type { GridPos, Point } from '@rotp/game-core';
import type { FloorName } from './walk/walk.type';

interface PlacedItem {
  tile: GridPos;
  unreachable?: boolean;
}

interface CheckSpot {
  tile: GridPos | null;
  position: Point | null;
  floor: FloorName | null;
  reachable: boolean | null;
  isHidden?: boolean;
  fronts?: readonly GridPos[];
  note?: string;
}

export type { CheckSpot, PlacedItem };
