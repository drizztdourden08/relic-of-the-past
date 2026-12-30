/* @layer renderer-hud @kind logic */
import type { FileSelectPicture } from '@rotp/game-core';
import type { PictureCut } from './file-select.type';

const cutPicture = ({ width, colors }: FileSelectPicture, { x, y, w, h, keepsBlack }: PictureCut): FileSelectPicture => {
  const out = new Uint8ClampedArray(w * h * 4);
  for (let row = 0; row < h; row += 1) {
    const from = ((y + row) * width + x) * 4;
    out.set(colors.subarray(from, from + w * 4), row * w * 4);
  }
  if (keepsBlack) return { width: w, height: h, colors: out };
  for (let at = 0; at < out.length; at += 4) {
    if ((out[at] ?? 0) + (out[at + 1] ?? 0) + (out[at + 2] ?? 0) === 0) out[at + 3] = 0;
  }
  return { width: w, height: h, colors: out };
};

export { cutPicture };
