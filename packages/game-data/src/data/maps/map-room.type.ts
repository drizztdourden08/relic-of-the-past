/* @layer shared-game-data @kind types */
import type { CheckId, ScreenId } from '../types';
import type { MapHidden, RevealRule } from './map-rule.type';
import type { MapCell, MapRows } from './map-sign.type';

type MapSide = 'north' | 'south' | 'west' | 'east';

type MapDoorKind = 'open' | 'small-key' | 'big-key' | 'bombable' | 'dash' | 'exploding' | 'shutter' | 'trap' | 'exit';

interface MapDoor {
  side: MapSide;
  kind: MapDoorKind;
  at: MapCell;
  to: number | null;
  warp?: true;
  stairs?: true;
  shows?: RevealRule;
  index?: number;
}

interface MapStairs {
  at: MapCell;
  way: 'up' | 'down';
  to: number | null;
  shows?: RevealRule;
}

interface MapHole {
  at: MapCell;
  cells: number;
  to: number;
  shows?: RevealRule;
}

interface MapWarp {
  at: MapCell;
  to: number | null;
  shows?: RevealRule;
}

interface MapChest {
  at: MapCell;
  size: 'small' | 'big';
  index: number;
  check: CheckId | null;
  shows?: RevealRule;
}

interface MapEntrance {
  entrance: number;
  at: MapCell;
}

interface MapRoom {
  screen: ScreenId | null;
  name?: string;
  dark?: true;
  secret?: true;
  quarters: string;
  rows: MapRows;
  doors: readonly MapDoor[];
  stairs?: readonly MapStairs[];
  holes?: readonly MapHole[];
  chests?: readonly MapChest[];
  checks?: readonly { check: CheckId; kind: 'boss' | 'prize' | 'standing' | 'chest' }[];
  warps?: readonly MapWarp[];
  hidden?: readonly MapHidden[];
}

export type { MapChest, MapDoor, MapDoorKind, MapEntrance, MapHole, MapRoom, MapSide, MapStairs, MapWarp };
