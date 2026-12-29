/* @layer renderer-lib @kind logic */
import type { CapLook, CapPicture } from './glyph-cap.type';
import { capShape } from './cap-shape';
import { drawTrimmed } from './draw-trimmed';
import { keptCanvas } from './kept-canvas';
import { newCanvas } from './new-canvas';
import { paintBody } from './paint-body';
import { paintLetter } from './paint-letter';

const painted = (picture: CapPicture, size: number, look: CapLook): HTMLCanvasElement | null => {
  const ctx = newCanvas(size);
  if (!ctx) return null;
  if (!picture.takesColor) {
    drawTrimmed(ctx, picture, size);
    return ctx.canvas;
  }
  const shape = capShape(picture, size);
  if (!shape) return null;
  paintBody(ctx, shape, look);
  paintLetter(ctx, shape, look);
  return ctx.canvas;
};

const drawCap = (picture: CapPicture, size: number, look: CapLook): HTMLCanvasElement | null => keptCanvas(
  `${picture.src}|${size}|${picture.takesColor ? JSON.stringify(look) : ''}`, () => painted(picture, size, look),
);

export { drawCap };
