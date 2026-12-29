/* @layer shared-game @kind types */
import type { MapChest, MapDoor, MapHole, MapRows, MapStairs, MapWarp, MapWhirlpool, OutdoorEntrance } from '../../data';

/** `full`: the drawing. `shape`: only the outline of the ground, one sign for all of it. `none`: nothing. */
type QuarterView = 'full' | 'shape' | 'none';

/** The four quarters: upper left, upper right, lower left, lower right. */
type QuarterViews = readonly [QuarterView, QuarterView, QuarterView, QuarterView];

interface ChestView {
  chest: MapChest;
  opened: boolean;
  /** The Big Key is held, so the big chest can be opened. */
  standsOut: boolean;
}

interface DoorView {
  door: MapDoor;
  /** False while the player only knows a way is there: draw it as an open door. */
  kindKnown: boolean;
  /** A big door the held Big Key opens. */
  standsOut: boolean;
}

/** All that may be drawn of a room, with nothing left to decide. */
interface MapRoomView {
  quarters: QuarterViews;
  /** The signs of the map data, plus 's' for a cell of a shape. */
  rows: MapRows;
  doors: readonly DoorView[];
  stairs: readonly MapStairs[];
  holes: readonly MapHole[];
  warps: readonly MapWarp[];
  chests: readonly ChestView[];
}

/** All that may be drawn of an outdoor screen. */
interface MapScreenView {
  visited: boolean;
  rows: MapRows;
  entrances: readonly OutdoorEntrance[];
  holes: readonly OutdoorEntrance[];
  whirlpools: readonly MapWhirlpool[];
}

export type { ChestView, DoorView, MapRoomView, MapScreenView, QuarterView, QuarterViews };
