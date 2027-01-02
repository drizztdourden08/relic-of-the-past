/* @layer bridge-wasm @kind types */
import type { GroundCell, GroundLevels } from '@rotp/game-data';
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

interface KnownCell {
  area: number;
  level: GroundCell;
  lift: number;
  mine: number;
  picture: number;
  isSolved: boolean;
}

interface BorderLine {
  start: number;
  along: number;
  inward: number;
}

type RimLook = (col: number, row: number) => RimSource;

type TreeBox = readonly [left: number, top: number, right: number, bottom: number];

export type { AreaLevels, BorderLine, KnownCell, LandPart, RimLook, TreeBox };
