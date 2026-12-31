/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { inksOf } from './inks-of';
import type { TileMark } from './live-ground.type';

const isMarked = ({ words, inks }: TileMark, tiles: AreaTiles): boolean => {
  const { cols, rows, stride } = tiles;
  if (inks !== inksOf(tiles) || words.length !== cols * rows) return false;
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) if (words[row * cols + col] !== tiles.words[row * stride + col]) return false;
  }
  return true;
};

export { isMarked };
