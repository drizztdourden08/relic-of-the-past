/* @layer bridge-wasm @kind types */
import type { ScreenShadowData } from '../../shadow-casting-types';
import type { AreaPixels } from '../../shadow-casting/area-tiles';

interface LandPart {
  area: number;
  screen: ScreenShadowData;
  pixels: AreaPixels;
  across: number;
  down: number;
}

interface RimSource {
  part: LandPart;
  col: number;
  row: number;
  isReal: boolean;
}

type RimLook = (col: number, row: number) => RimSource;

export type { LandPart, RimLook, RimSource };
