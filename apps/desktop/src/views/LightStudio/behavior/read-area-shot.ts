/* @layer renderer-components @kind logic */
import { areaColors, readAreaPixels, readCoreLight } from '@rotp/game-core';
import type { AreaShot } from './light-studio.type';

const readAreaShot = (): AreaShot | null => {
  const core = readCoreLight();
  const tiles = core?.tiles();
  if (!core || !tiles) return null;
  const pixels = readAreaPixels(tiles);
  const colors = new ImageData(areaColors(pixels, tiles.cgram), pixels.width, pixels.height);
  const picture = document.createElement('canvas');
  picture.width = pixels.width;
  picture.height = pixels.height;
  picture.getContext('2d')?.putImageData(colors, 0, 0);
  return { area: core.area, pixels, colors, picture };
};

export { readAreaShot };
