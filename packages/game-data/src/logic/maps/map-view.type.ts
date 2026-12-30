/* @layer shared-game @kind types */
import type {
  MapCell, MapChest, MapDoor, MapHole, MapRows, MapStairs, MapWarp, MapWhirlpool, OutdoorEntrance, RegionId, RevealRule,
} from '../../data';

type QuarterView = 'full' | 'shape' | 'none';

type QuarterViews = readonly [QuarterView, QuarterView, QuarterView, QuarterView];

interface PlacedMark {
  at: MapCell;
  shows?: RevealRule;
}

interface ChestView {
  chest: MapChest;
  opened: boolean;
  standsOut: boolean;
}

interface DoorView {
  door: MapDoor;
  kindKnown: boolean;
  standsOut: boolean;
}

interface MapRoomView {
  quarters: QuarterViews;
  rows: MapRows;
  doors: readonly DoorView[];
  stairs: readonly MapStairs[];
  holes: readonly MapHole[];
  warps: readonly MapWarp[];
  chests: readonly ChestView[];
}

interface MapScreenView {
  visited: boolean;
  rows: MapRows;
  entrances: readonly OutdoorEntrance[];
  holes: readonly OutdoorEntrance[];
  whirlpools: readonly MapWhirlpool[];
}

interface SpecialPlace {
  screens: readonly number[];
  from: number;
  to: number;
  tall: number;
  regionId: RegionId | null;
}

export type { ChestView, DoorView, MapRoomView, MapScreenView, PlacedMark, QuarterView, QuarterViews, SpecialPlace };
