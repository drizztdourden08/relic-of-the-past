/* @layer renderer-app @kind types */
import type { GridPos, Point } from '@rotp/game-core';
import type { WayBlocker } from '@rotp/navigation';
import type { FloorName } from './walk/walk.type';

interface PlacedItem {
  tile: GridPos;
  unreachable?: boolean;
}

type PlacedChecks = readonly (PlacedItem & { checkId?: string })[];

interface DigGame {
  gameOn: boolean;
  digs: number;
  prizeOut: boolean;
  dug: Point[];
}

interface CheckSpot {
  tile: GridPos | null;
  position: Point | null;
  floor: FloorName | null;
  reachable: boolean | null;
  isHidden?: boolean;
  fronts?: readonly GridPos[];
  note?: string;
  dig?: DigGame;
}

interface SpotReport extends Pick<CheckSpot, 'tile' | 'position' | 'floor' | 'reachable' | 'note' | 'dig'> {
  hiddenUntil?: string;
  inTheWay?: readonly WayBlocker[];
}

export type { CheckSpot, PlacedChecks, PlacedItem, SpotReport };
