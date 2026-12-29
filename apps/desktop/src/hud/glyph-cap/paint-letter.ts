/* @layer renderer-lib @kind logic */
import type { CapLook, CapShape } from './glyph-cap.type';
import { LETTER_EDGE, LETTER_EDGE_STEPS } from './glyph-cap.constants';
import { newCanvas } from './new-canvas';
import { rgbOf } from './rgb-of';

const letterIn = ({ letter, size }: CapShape, color: string): HTMLCanvasElement | null => {
  const ctx = newCanvas(size);
  if (!ctx) return null;
  const picture = ctx.createImageData(size, size);
  const rgb = rgbOf(color);
  letter.forEach((cover, at) => picture.data.set([...rgb, cover * 255], at * 4));
  ctx.putImageData(picture, 0, 0);
  return ctx.canvas;
};

const paintLetter = (ctx: CanvasRenderingContext2D, shape: CapShape, look: CapLook): void => {
  const { size } = shape;
  const side = size * look.letterSize;
  const left = (size - side) / 2 + look.letterX * size;
  const top = (size - side) / 2 + look.letterY * size;
  const dark = letterIn(shape, look.letterEdge);
  const plain = letterIn(shape, look.letterColor);
  if (!dark || !plain || side <= 0) return;
  ctx.imageSmoothingQuality = 'high';
  const far = Math.max(1, size * LETTER_EDGE);
  for (let step = 0; step < LETTER_EDGE_STEPS; step++) {
    const turn = (step / LETTER_EDGE_STEPS) * Math.PI * 2;
    ctx.drawImage(dark, left + Math.cos(turn) * far, top + Math.sin(turn) * far, side, side);
  }
  ctx.drawImage(plain, left, top, side, side);
};

export { paintLetter };
