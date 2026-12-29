/* @layer renderer-app @kind logic */
import { openGround } from '@rotp/game-core';
import type { AreaPixels, ShadowObject } from '@rotp/game-core';
import { HEX_NIBBLE, TILE } from './light-editing.constants';

const outlineFromPixels = (object: ShadowObject, place: { x: number; y: number }, area: AreaPixels, ground: readonly number[]): string[] => {
  const width = object.cols * TILE, height = object.rows * TILE;
  const open = openGround(area, { x: place.x, y: place.y, width, height }, new Set(ground));
  return Array.from({ length: height }, (_, y) => {
    let row = '';
    for (let x = 0; x < width; x += HEX_NIBBLE) {
      let digit = 0;
      for (let bit = 0; bit < HEX_NIBBLE; bit += 1) digit = digit * 2 + (open[y * width + x + bit] === 1 ? 0 : 1);
      row += digit.toString(16);
    }
    return row;
  });
};

export { outlineFromPixels };
