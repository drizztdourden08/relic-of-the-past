/* @layer renderer-app @kind logic */
import type { AreaPixels, FoundObject } from '@rotp/game-core';
import type { PixelRect } from './light-editing.type';
import { TILE } from './light-editing.constants';

const tilesUnder = (area: AreaPixels, { x, y, width, height }: PixelRect): number[] => {
  const right = Math.min(area.width, x + width), bottom = Math.min(area.height, y + height);
  const cells: number[] = [];
  for (let py = Math.max(0, y); py < bottom; py += TILE) {
    for (let px = Math.max(0, x); px < right; px += TILE) cells.push(Math.floor(py / TILE) * area.cols + Math.floor(px / TILE));
  }
  return cells;
};

const setUpTiles = (area: AreaPixels, objects: readonly FoundObject[]): Set<number> =>
  new Set(objects.flatMap(({ object, x, y }) => object.parts.flatMap((part) =>
    tilesUnder(area, { x: x + part.x, y: y + part.y, width: part.width, height: part.height }))));

export { setUpTiles };
