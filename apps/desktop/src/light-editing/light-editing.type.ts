/* @layer renderer-app @kind types */
import type { AreaPixels, ShadowCastingProject } from '@rotp/game-core';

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

interface FromArea {
  project: ShadowCastingProject;
  area: AreaPixels;
  rect: PixelRect;
}

interface OpenPlace extends PixelRect {
  key: string;
}

export type { FromArea, OpenPlace, PixelRect, TilePoint };
