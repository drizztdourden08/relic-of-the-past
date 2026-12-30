/* @layer bridge-wasm @kind logic */
import { areaWords } from '../../hd-water/water-ground';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { TileMark } from './live-ground.type';

const inksOf = ({ cols, tileBase, withoutShadows }: AreaTiles): string => `${cols}/${tileBase}/${withoutShadows ? 1 : 0}`;

const markOf = (tiles: AreaTiles): TileMark => ({ words: areaWords(tiles), inks: inksOf(tiles) });

const isMarked = ({ words, inks }: TileMark, tiles: AreaTiles): boolean => {
  const { cols, rows, stride } = tiles;
  if (inks !== inksOf(tiles) || words.length !== cols * rows) return false;
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) if (words[row * cols + col] !== tiles.words[row * stride + col]) return false;
  }
  return true;
};

export { isMarked, markOf };
