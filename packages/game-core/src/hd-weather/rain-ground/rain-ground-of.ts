/* @layer bridge-wasm @kind logic */
import { areaWords } from '../../hd-water/water-ground';
import { wetCells } from '../../hd-water/water-ground/wet-cells';
import { isCliffAttribute, isStandingAttribute } from '../../shadow-casting/area-tiles';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { ATTRIBUTE_MASK } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { KIND } from './rain-ground.constants';
import type { RainGround } from './rain-ground.type';

const rainGroundOf = (tiles: AreaTiles, area: number): RainGround => {
  const { attributes, cols, rows } = tiles, words = areaWords(tiles), wet = wetCells(words, attributes);
  const kindOf = (word: number, at: number): number => {
    if (wet[at]) return KIND.water;
    const attribute = attributes[word & ATTRIBUTE_MASK] ?? 0;
    return isCliffAttribute(attribute) || isStandingAttribute(attribute) ? KIND.upright : KIND.open;
  };
  return { cells: Uint8Array.from(words, kindOf), cols, rows, home: areaHome(area) };
};

export { rainGroundOf };
