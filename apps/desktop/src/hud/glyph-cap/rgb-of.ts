/* @layer renderer-lib @kind logic */
import type { Rgb } from './glyph-cap.type';
import { newCanvas } from './new-canvas';

const known = new Map<string, Rgb>();

const readRgb = (color: string): Rgb => {
  const ctx = newCanvas(1);
  if (!ctx) return [0, 0, 0];
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  const [r = 0, g = 0, b = 0] = ctx.getImageData(0, 0, 1, 1).data;
  return [r, g, b];
};

const rgbOf = (color: string): Rgb => {
  const rgb = known.get(color) ?? readRgb(color);
  known.set(color, rgb);
  return rgb;
};

export { rgbOf };
