/* @layer renderer-components @kind logic */
import type { StreamPicture } from '@rotp/game-core';
import { toCanvasOrder } from '@app/stream/feed/to-canvas-order';

const putPixels = (canvas: HTMLCanvasElement, { data, width, height }: StreamPicture): void => {
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;
  canvas.getContext('2d')?.putImageData(new ImageData(toCanvasOrder(data.slice()), width, height), 0, 0);
};

export { putPixels };
