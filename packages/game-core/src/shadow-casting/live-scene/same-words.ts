/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../area-tiles';

const sameWords = (known: Uint16Array | null, { words, cols, rows, stride }: Pick<AreaTiles, 'words' | 'cols' | 'rows' | 'stride'>): boolean => {
  if (!known) return false;
  for (let row = 0; row < rows; row += 1) {
    for (let cell = row * stride; cell < row * stride + cols; cell += 1) if (known[cell] !== words[cell]) return false;
  }
  return true;
};

export { sameWords };
