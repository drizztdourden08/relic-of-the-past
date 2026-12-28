/* @layer electron-main @kind logic */
import { ALPHA_BYTE, GRAY_SHARE, INSIDE_ALPHA, OUTLINE_ALPHA, PIXEL_BYTES } from './missing-sprite.constants';

const outlineOf = (pixels: Uint8Array, width: number, height: number): Buffer => {
  const isDrawn = (x: number, y: number): boolean => x >= 0 && y >= 0 && x < width && y < height
    && (pixels[(y * width + x) * PIXEL_BYTES + ALPHA_BYTE] ?? 0) > 0;
  const out = Buffer.alloc(width * height * PIXEL_BYTES);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (!isDrawn(x, y)) continue;
      const isInside = isDrawn(x - 1, y) && isDrawn(x + 1, y) && isDrawn(x, y - 1) && isDrawn(x, y + 1);
      const alpha = isInside ? INSIDE_ALPHA : OUTLINE_ALPHA;
      const gray = Math.round(alpha * GRAY_SHARE);
      out.set([gray, gray, gray, alpha], (y * width + x) * PIXEL_BYTES);
    }
  }
  return out;
};

export { outlineOf };
