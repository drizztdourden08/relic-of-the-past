/* @layer bridge-wasm @kind logic */
import type { TileBox, Values } from './scene-patch.type';

const cutValues = <T extends Values>(from: T, cols: number, box: TileBox): T => {
  const wide = box.right - box.left, out = from.slice(0, wide * (box.bottom - box.top)) as T;
  for (let row = box.top; row < box.bottom; row += 1) out.set(from.subarray(row * cols + box.left, row * cols + box.right), (row - box.top) * wide);
  return out;
};

const pasteValues = (to: Values, from: Values, { cols, box, inner, channels }: { cols: number; box: TileBox; inner: TileBox; channels: number }): void => {
  const wide = box.right - box.left;
  for (let row = inner.top; row < inner.bottom; row += 1) {
    const start = ((row - box.top) * wide + inner.left - box.left) * channels;
    to.set(from.subarray(start, start + (inner.right - inner.left) * channels), (row * cols + inner.left) * channels);
  }
};

const inPixels = ({ left, top, right, bottom }: TileBox, size: number): TileBox => ({ left: left * size, top: top * size, right: right * size, bottom: bottom * size });

export { cutValues, inPixels, pasteValues };
