/* @layer renderer-app @kind types */
import type { AreaPixels, FoundObject, ScreenShadowData, ShadowCastingProject } from '@rotp/game-core';

interface PixelRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface TilePoint {
  col: number;
  row: number;
}

type ScreenChange = (screen: ScreenShadowData) => ScreenShadowData;

interface FromArea {
  project: ShadowCastingProject;
  area: AreaPixels;
  rect: PixelRect;
}

interface OpenPlace extends PixelRect {
  key: string;
}

type LevelValue = number | null;

export type { FoundObject, FromArea, LevelValue, OpenPlace, PixelRect, ScreenChange, TilePoint };
