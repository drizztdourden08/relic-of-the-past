/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { areaWords } from './area-words';
import { cellFacts } from './cell-facts';
import { hasOutdoorWater } from './has-outdoor-water';
import { openWater } from './open-water';
import { outdoorNatures } from './outdoor-natures';
import { tileAtlas } from './tile-atlas';
import type { WaterGround, WaterKinds } from './water-ground.type';
import { wetCells } from './wet-cells';

const outdoorGround = (tiles: AreaTiles, kinds: WaterKinds): WaterGround | null => {
  const { cols, rows, attributes } = tiles, words = areaWords(tiles);
  if (!hasOutdoorWater(tiles, words)) return null;
  return {
    cols, rows, words, plane: 'ground', isRoom: false, flow: [0, 0], kinds,
    atlas: tileAtlas(tiles, words), open: openWater(wetCells(words, attributes), cols), ...cellFacts(words, attributes, outdoorNatures(attributes), cols),
  };
};

export { outdoorGround };
