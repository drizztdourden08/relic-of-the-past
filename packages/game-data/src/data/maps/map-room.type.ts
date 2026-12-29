/* @layer shared-game-data @kind types */
import type { CheckId, ScreenId } from '../types';
import type { MapHidden, RevealRule } from './map-rule.type';
import type { MapCell, MapRows } from './map-sign.type';

type MapSide = 'north' | 'south' | 'west' | 'east';

type MapDoorKind = 'open' | 'small-key' | 'big-key' | 'bombable' | 'dash' | 'exploding' | 'shutter' | 'trap' | 'exit';

/** A way out of a room. `to` is the room behind it, the same room for an inner door, null for the way outside. */
interface MapDoor {
  side: MapSide;
  kind: MapDoorKind;
  at: MapCell;
  to: number | null;
  /** The room behind it does not lie beside this one on the floor. */
  warp?: true;
  /** Stairs lie behind the door. */
  stairs?: true;
  shows?: RevealRule;
}

interface MapStairs {
  at: MapCell;
  way: 'up' | 'down';
  to: number | null;
  shows?: RevealRule;
}

/** A pit that leads to another room, at its middle. */
interface MapHole {
  at: MapCell;
  cells: number;
  to: number;
  shows?: RevealRule;
}

/** A tile that carries Link to another room. */
interface MapWarp {
  at: MapCell;
  to: number | null;
  shows?: RevealRule;
}

/** The upper left cell of a chest. A small one is 2 by 2 cells, a big one 4 by 3. */
interface MapChest {
  at: MapCell;
  size: 'small' | 'big';
  /** Its number in the room, which is also its bit in the save. */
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
  /** Set only for a room with no screen record. */
  name?: string;
  dark?: true;
  /** One digit per quarter, upper left, upper right, lower left, lower right: 1 where there is something to draw. */
  quarters: string;
  rows: MapRows;
  doors: readonly MapDoor[];
  stairs?: readonly MapStairs[];
  holes?: readonly MapHole[];
  chests?: readonly MapChest[];
  /** Checks of the room without a chest, such as the prize of a boss. */
  checks?: readonly { check: CheckId; kind: 'boss' | 'prize' | 'standing' | 'chest' }[];
  warps?: readonly MapWarp[];
  hidden?: readonly MapHidden[];
}

export type { MapChest, MapDoor, MapDoorKind, MapEntrance, MapHole, MapRoom, MapSide, MapStairs, MapWarp };
