/* @layer bridge-wasm @kind types */
import type { AreaTiles } from '../area-tiles';
import type { FrameMask } from '../renderer';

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
}

interface CoreLightFrame {
  mask: FrameMask;
  casts: CoreCast[];
  tiles: () => AreaTiles | null;
  stage: number;
  isRaining: boolean;
  isMisty: boolean;
  hasPendant: boolean;
  isFresh: boolean;
  mainModule: number;
  submodule: number;
  area: number;
}

export type { CoreCast, CoreLightFrame };
