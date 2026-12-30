/* @layer bridge-wasm @kind types */
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import type { FrameMask } from '../../shadow-casting/renderer';
import type { WaterGround, WaterPlace } from '../water-ground';
import type { WaterLife } from '../water-life';

interface CoreColors {
  entries: Uint8Array;
  palette: Uint16Array;
  brightness: number;
  veilShare: number;
  veilShift: readonly [x: number, y: number];
}

interface WaterScene {
  places: readonly WaterPlace[];
  mask: FrameMask;
  colors: CoreColors;
  life: WaterLife;
  left: number;
  top: number;
  time: number;
}

interface WaterLook {
  core: CoreLightFrame;
  colors: CoreColors;
  left: number;
  top: number;
  time: number;
}

interface LiveWater {
  follow: (look: WaterLook) => WaterScene | null;
  rest: () => void;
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
}

export type { CoreColors, KnownPlace, LiveWater, PlaceNow, WaterLook, WaterScene };
