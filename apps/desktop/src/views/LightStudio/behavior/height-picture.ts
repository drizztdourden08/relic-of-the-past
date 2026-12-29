/* @layer renderer-components @kind logic */
import type { LightScene } from '@rotp/game-core';

const LOWEST = -24;
const HIGHEST = 96;
const LOW_COLOR = [22, 26, 62] as const;
const MIDDLE_COLOR = [70, 122, 140] as const;
const HIGH_COLOR = [255, 226, 150] as const;

const heightPicture = ({ width, height, surface }: LightScene): HTMLCanvasElement => {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const image = new ImageData(width, height);
  for (let cell = 0; cell < width * height; cell += 1) {
    const share = Math.min(1, Math.max(0, ((surface[cell * 4 + 1] ?? 0) - LOWEST) / (HIGHEST - LOWEST)));
    const [from, to, at] = share < 0.4 ? [LOW_COLOR, MIDDLE_COLOR, share / 0.4] : [MIDDLE_COLOR, HIGH_COLOR, (share - 0.4) / 0.6];
    for (const channel of [0, 1, 2] as const) image.data[cell * 4 + channel] = from[channel] * (1 - at) + to[channel] * at;
    image.data[cell * 4 + 3] = 255;
  }
  canvas.getContext('2d')?.putImageData(image, 0, 0);
  return canvas;
};

export { heightPicture };
