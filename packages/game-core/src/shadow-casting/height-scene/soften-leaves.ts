/* @layer bridge-wasm @kind logic */
import { LEAF_SEAM_PX } from './height-scene.constants';
import type { SceneDraft } from './height-scene.type';

const softenRow = (values: Float32Array, leaves: Uint8Array, start: number, width: number): void => {
  const before = values.slice(start, start + width);
  let sum = 0, count = 0, from = 0, to = 0;
  for (let col = 0; col < width; col += 1) {
    if (leaves[start + col] === 0) {
      sum = 0;
      count = 0;
      from = col + 1;
      to = col + 1;
      continue;
    }
    while (to < width && to <= col + LEAF_SEAM_PX && leaves[start + to] !== 0) {
      sum += before[to] ?? 0;
      count += 1;
      to += 1;
    }
    while (from < col - LEAF_SEAM_PX) {
      sum -= before[from] ?? 0;
      count -= 1;
      from += 1;
    }
    values[start + col] = sum / Math.max(1, count);
  }
};

const softenLeaves = ({ leaves, normalX, normalY, width, height }: SceneDraft): void => {
  for (let row = 0; row < height; row += 1) for (const values of [normalX, normalY]) softenRow(values, leaves, row * width, width);
};

export { softenLeaves };
