/* @layer bridge-wasm @kind types */
import type { LandPlace } from '../../land-end';
import type { AreaTiles } from '../area-tiles';
import type { FrameMask } from '../renderer';
import type { HEADER } from './core-frame.constants';

type HeaderReader = (name: keyof typeof HEADER) => number;

interface CoreCast {
  kind: number;
  id: number;
  slot: number;
  height: number;
  left: number;
  right: number;
  top: number;
  bottom: number;
  ground: number;
  ovalLeft: number;
  ovalRight: number;
  isUnder: boolean;
  isHidden: boolean;
}

interface OriginalRoom {
  data: Uint8Array;
  width: number;
  height: number;
}

interface WallSlide {
  shift: number;
  left: number;
  top: number;
  right: number;
  bottom: number;
}

interface CoreRoom {
  slide: () => WallSlide | null;
  kinds: () => Uint8Array;
  doorTypes: Uint16Array;
  doorAddresses: Uint16Array;
  doorDirections: Uint16Array;
  index: number;
  isDark: boolean;
  hasCone: boolean;
  hasTorches: boolean;
  darkness: number;
  original: OriginalRoom | null;
  colors: Uint16Array;
  tiles: () => AreaTiles;
}

type FrameCircle = readonly [x: number, y: number, halfWidth: number, halfHeight: number];

interface CoreLightFrame {
  mask: FrameMask;
  casts: CoreCast[];
  tiles: () => AreaTiles | null;
  nextTiles: (area: number) => AreaTiles | null;
  stage: number;
  isRaining: boolean;
  hasRainLayer: boolean;
  isMisty: boolean;
  hasPendant: boolean;
  isFresh: boolean;
  isBlack: boolean;
  isDark: boolean;
  brightness: number;
  mainModule: number;
  submodule: number;
  area: number;
  lands: readonly LandPlace[];
  room: CoreRoom | null;
  facing: number;
  hasLinkLight: boolean;
  circle: FrameCircle | null;
}

interface CastCover {
  layers: number;
  floor: number;
  hasCoveredFeet: boolean;
}

interface Standing {
  ground: number;
  neverOn: number;
}

interface CastView {
  left: number;
  top: number;
  isRoom?: boolean;
  mask: CoreLightFrame['mask'];
}

interface CoreReader {
  call: (name: string) => number;
  bytes: () => Uint8Array;
}

interface TileAddresses {
  tiles: number;
  withoutShadows: () => number;
  corrected: () => number;
  vram: number;
  cgram: number;
  isBig: boolean;
}

export type { CastCover, CastView, CoreCast, CoreLightFrame, CoreReader, CoreRoom, FrameCircle, HeaderReader, Standing, TileAddresses, WallSlide };
