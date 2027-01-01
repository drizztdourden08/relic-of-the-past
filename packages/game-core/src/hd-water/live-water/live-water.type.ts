/* @layer bridge-wasm @kind types */
import type { LandBuilder } from '../../land-builder';
import type { LandPlace, ShoreBox } from '../../land-end';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { CoreLightFrame, CoreRoom } from '../../shadow-casting/core-frame';
import type { Rect } from '../../shadow-casting/joined-land';
import type { FrameMask } from '../../shadow-casting/renderer';
import type { WaterArea } from '../joined-water';
import type { WaterGround, WaterPlace } from '../water-ground';
import type { WaterLife } from '../water-life';
import type { ShownWater, WaterParts } from '../water-parts';

interface CoreColors {
  entries: Uint8Array;
  palette: Uint16Array;
  brightness: number;
  veilShare: number;
  veilShift: readonly [x: number, y: number];
}

type DrawnBox = readonly [left: number, top: number, right: number, bottom: number];

interface WaterScene {
  ahead?: readonly WaterGround[];
  area?: number;
  places: readonly WaterPlace[];
  mask: FrameMask;
  colors: CoreColors;
  life: WaterLife;
  shown: ShownWater;
  drawnBox: DrawnBox;
  goesOn: boolean;
  shores: readonly ShoreBox[];
  left: number;
  top: number;
  time: number;
}

interface WaterLook {
  project: ShadowCastingProject | null;
  core: CoreLightFrame;
  parts: WaterParts;
  colors: CoreColors;
  drawnBox: DrawnBox;
  goesOn: boolean;
  left: number;
  top: number;
  time: number;
}

interface JoinedWaterState {
  next: (() => WaterGround | null) | null;
  window: Rect | null;
  place: WaterPlace | null;
  areas: readonly WaterArea[];
  turn: number;
  heights: readonly (Uint8Array | undefined)[];
}

interface JoinedPlaces {
  ahead?: readonly WaterGround[];
  places: readonly WaterPlace[];
  shores: readonly LandPlace[];
}

interface JoinedWater {
  warmExit: (core: CoreLightFrame) => WaterGround | null;
  takesExit: (area: number) => boolean;
  prepare: (core: CoreLightFrame) => void;
  isShown: () => boolean;
  follow: (look: WaterLook) => JoinedPlaces;
  rest: () => void;
}

interface RoomWaters {
  follow: (played: CoreRoom) => JoinedPlaces;
  rest: () => void;
}

interface LiveWater {
  exitGround: () => WaterGround | null;
  follow: (look: WaterLook) => WaterScene | null;
  rest: () => void;
}

interface PlaceTiles {
  tiles: AreaTiles | null;
  words: Uint16Array;
  classes: Uint8Array;
  grounds: (previous?: readonly WaterGround[]) => WaterGround[];
}

interface PlaceNow {
  key: number;
  isRoom: boolean;
  home: readonly [x: number, y: number];
  read: () => PlaceTiles | null;
}

interface KnownPlace extends Pick<PlaceNow, 'key' | 'isRoom' | 'home'> {
  words: Uint16Array;
  classes: Uint8Array;
  grounds: readonly WaterGround[];
  hasHeights: boolean;
}

interface HeightSource {
  project: ShadowCastingProject | null;
  builder: LandBuilder;
  isAhead?: boolean;
}

interface WaterAhead {
  grounds: () => readonly WaterGround[];
  rest: () => void;
  look: (core: CoreLightFrame, project: ShadowCastingProject | null) => void;
  take: (key: number, found: PlaceTiles) => KnownPlace | null;
}

type ViewMiddle = readonly [x: number, y: number];
type TileBox = readonly [left: number, top: number, right: number, bottom: number];

export type { CoreColors, DrawnBox, HeightSource, JoinedPlaces, JoinedWater, JoinedWaterState, KnownPlace, LiveWater, PlaceNow, PlaceTiles, RoomWaters, TileBox, ViewMiddle, WaterAhead, WaterLook, WaterScene };
