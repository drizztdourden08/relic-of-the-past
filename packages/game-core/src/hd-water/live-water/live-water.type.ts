/* @layer bridge-wasm @kind types */
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import type { FrameMask } from '../../shadow-casting/renderer';
import type { WaterGround } from '../water-ground';

interface CoreColors {
  entries: Uint8Array;
  palette: Uint16Array;
  brightness: number;
}

interface WaterPlace {
  area: number;
  ground: WaterGround;
  home: readonly [x: number, y: number];
}

interface WaterScene {
  places: readonly WaterPlace[];
  mask: FrameMask;
  colors: CoreColors;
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

interface KnownPlace {
  area: number;
  words: Uint16Array;
  ground: WaterGround | null;
}

export type { CoreColors, KnownPlace, LiveWater, WaterLook, WaterPlace, WaterScene };
