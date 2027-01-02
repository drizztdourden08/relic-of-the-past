/* @layer bridge-wasm @kind types */
import type { GroundLevels } from '@rotp/game-data';
import type { LevelSlope } from '../level-slope';
import type { ScreenShadowData } from '../../shadow-casting-types';
import type { AreaPixels } from '../../shadow-casting/area-tiles';

interface LandPart {
  area: number;
  screen: ScreenShadowData;
  pixels: AreaPixels;
  across: number;
  down: number;
}

interface AreaLevels {
  levels: GroundLevels | null;
  slope: LevelSlope | null;
}

interface RimSource {
  part: LandPart;
  col: number;
  row: number;
  isReal: boolean;
}

type RimLook = (col: number, row: number) => RimSource;

type TreeBox = readonly [left: number, top: number, right: number, bottom: number];

export type { AreaLevels, LandPart, RimLook, TreeBox };
