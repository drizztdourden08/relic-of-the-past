/* @layer bridge-wasm @kind logic */
import type { TileBox, Values } from './scene-patch.type';

const cutValues = <T extends Values>(from: T, cols: number, box: TileBox): T => {
  const wide = box.right - box.left, out = from.slice(0, wide * (box.bottom - box.top)) as T;
  for (let row = box.top; row < box.bottom; row += 1) out.set(from.subarray(row * cols + box.left, row * cols + box.right), (row - box.top) * wide);
  return out;
};

export { cutValues };
