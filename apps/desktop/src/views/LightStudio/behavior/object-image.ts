/* @layer renderer-components @kind logic */
import type { FoundObject } from '@rotp/game-core';
import { TILE } from '@app/light-editing';
import type { PixelRect } from '@app/light-editing';
import type { AreaShot } from './light-studio.type';

const rectImage = ({ colors }: AreaShot, rect: PixelRect): { width: number; height: number; rgba: Uint8ClampedArray } => {
  const width = Math.max(1, rect.width), height = Math.max(1, rect.height);
  const rgba = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const px = rect.x + x, py = rect.y + y;
      if (px < 0 || py < 0 || px >= colors.width || py >= colors.height) continue;
      const from = (py * colors.width + px) * 4;
      rgba.set(colors.data.subarray(from, from + 4), (y * width + x) * 4);
    }
  }
  return { width, height, rgba };
};

const objectImage = (shot: AreaShot, { object, x, y }: FoundObject) =>
  rectImage(shot, { x, y, width: object.cols * TILE, height: object.rows * TILE });

export { objectImage, rectImage };
