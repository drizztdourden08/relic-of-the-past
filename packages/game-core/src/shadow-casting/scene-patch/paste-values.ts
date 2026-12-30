/* @layer bridge-wasm @kind logic */
import type { TileBox, Values } from './scene-patch.type';

const pasteValues = (to: Values, from: Values, { cols, box, inner, channels }: { cols: number; box: TileBox; inner: TileBox; channels: number }): void => {
  const wide = box.right - box.left;
  for (let row = inner.top; row < inner.bottom; row += 1) {
    const start = ((row - box.top) * wide + inner.left - box.left) * channels;
    to.set(from.subarray(start, start + (inner.right - inner.left) * channels), (row * cols + inner.left) * channels);
  }
};

export { pasteValues };
