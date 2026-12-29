/* @layer renderer-app @kind logic */
import type { AreaPixels, FoundObject } from '@rotp/game-core';
import { TILE } from './light-editing.constants';

const setUpTiles = (area: AreaPixels, objects: readonly FoundObject[]): Set<number> => {
  const done = new Set<number>();
  for (const { object, x, y } of objects) {
    for (const part of object.parts) {
      const right = Math.min(area.width, x + part.x + part.width), bottom = Math.min(area.height, y + part.y + part.height);
      for (let py = Math.max(0, y + part.y); py < bottom; py += TILE) {
        for (let px = Math.max(0, x + part.x); px < right; px += TILE) done.add(Math.floor(py / TILE) * area.cols + Math.floor(px / TILE));
      }
    }
  }
  return done;
};

export { setUpTiles };
