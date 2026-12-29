/* @layer renderer-lib @kind logic */
import { HALF_ALPHA, RING_SHARE } from './glyph-cap.constants';

const isRing = (letter: Float32Array, size: number, box: { w: number; h: number }): boolean => {
  const edges = { left: size, right: 0, top: size, bottom: 0 };
  letter.forEach((cover, at) => {
    if (cover < HALF_ALPHA) return;
    const x = at % size;
    const y = Math.floor(at / size);
    edges.left = Math.min(edges.left, x);
    edges.right = Math.max(edges.right, x + 1);
    edges.top = Math.min(edges.top, y);
    edges.bottom = Math.max(edges.bottom, y + 1);
  });
  const by = size / Math.max(box.w, box.h);
  return edges.right - edges.left > box.w * by * RING_SHARE && edges.bottom - edges.top > box.h * by * RING_SHARE;
};

export { isRing };
