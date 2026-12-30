/* @layer bridge-wasm @kind types */
import type { ShoreBox } from '../../land-end';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import type { FrameMask } from '../../shadow-casting/renderer';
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

interface LiveWater {
  follow: (look: WaterLook) => WaterScene | null;
  rest: () => void;
}

type HeightStep = () => Uint8Array | null;
type Shore = 'bank' | 'cliff' | 'post';

interface LandColumn {
  ownAt: (y: number) => number;
  isWet: (y: number) => boolean;
  isThing: (y: number) => boolean;
}

interface PlaceTiles {
  words: Uint16Array;
  classes: Uint8Array;
  grounds: () => WaterGround[];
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
  nextHeights: HeightStep | null;
}

export type { CoreColors, HeightStep, KnownPlace, LandColumn, LiveWater, PlaceNow, PlaceTiles, Shore, WaterLook, WaterScene };
