/* @layer renderer-lib @kind logic */
import { itemAt } from '@app/checked-access';
import type { CapPicture, CapShape } from './glyph-cap.type';
import { depthIn } from './depth-in';
import { drawTrimmed } from './draw-trimmed';
import { HALF_ALPHA } from './glyph-cap.constants';
import { isRing } from './is-ring';
import { newCanvas } from './new-canvas';
import { outsideOf } from './outside-of';

const alphaOf = (picture: CapPicture, size: number): Float32Array | null => {
  const ctx = newCanvas(size);
  if (!ctx) return null;
  drawTrimmed(ctx, picture, size);
  const { data } = ctx.getImageData(0, 0, size, size);
  return Float32Array.from({ length: size * size }, (_, at) => itemAt(data, at * 4 + 3) / 255);
};

const capShape = (picture: CapPicture, size: number): CapShape | null => {
  const alpha = alphaOf(picture, size);
  if (!alpha) return null;
  const outside = outsideOf(alpha, size);
  const isOut = (x: number, y: number): boolean => (
    x < 0 || y < 0 || x >= size || y >= size || outside[y * size + x] === 1
  );
  const touchesOutside = (at: number): boolean => {
    const x = at % size;
    const y = Math.floor(at / size);
    return isOut(x + 1, y) || isOut(x - 1, y) || isOut(x, y + 1) || isOut(x, y - 1);
  };
  const body = alpha.map((cover, at) => (
    outside[at] === 1 || (cover >= HALF_ALPHA && touchesOutside(at)) ? cover : 1
  ));
  const hole = body.map((cover, at) => cover - itemAt(alpha, at));
  const { box } = picture;
  return {
    size, body, depth: depthIn(body, size), letter: isRing(hole, size, box) ? new Float32Array(size * size) : hole,
    reach: (size * Math.min(box.w, box.h)) / Math.max(box.w, box.h) / 2,
  };
};

export { capShape };
