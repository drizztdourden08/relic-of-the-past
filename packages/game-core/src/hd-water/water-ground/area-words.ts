/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';

const areaWords = ({ cols, rows, stride, words }: AreaTiles): Uint16Array => {
  const out = new Uint16Array(cols * rows);
  for (let row = 0; row < rows; row += 1) out.set(words.subarray(row * stride, row * stride + cols), row * cols);
  return out;
};

export { areaWords };
