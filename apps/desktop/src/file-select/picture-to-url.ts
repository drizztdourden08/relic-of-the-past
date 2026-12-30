/* @layer renderer-hud @kind logic */
import type { FileSelectPicture } from '@rotp/game-core';

const pictureToUrl = ({ width, height, colors }: FileSelectPicture): string => {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.getContext('2d')?.putImageData(new ImageData(colors, width, height), 0, 0);
  return canvas.toDataURL('image/png');
};

export { pictureToUrl };
