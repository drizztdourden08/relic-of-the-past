/* @layer renderer-lib @kind logic */
import type { CapPicture } from './glyph-cap.type';

const drawTrimmed = (ctx: CanvasRenderingContext2D, { image, box }: CapPicture, size: number): void => {
  const by = size / Math.max(box.w, box.h);
  const w = box.w * by;
  const h = box.h * by;
  ctx.drawImage(image, box.x, box.y, box.w, box.h, (size - w) / 2, (size - h) / 2, w, h);
};

export { drawTrimmed };
