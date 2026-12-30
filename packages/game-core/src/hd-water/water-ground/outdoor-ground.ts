/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { areaWords } from './area-words';
import { fallTiles } from './fall-tiles';
import { hasOutdoorWater } from './has-outdoor-water';
import { openWater } from './open-water';
import { outdoorKinds } from './outdoor-kinds';
import { tileAtlas } from './tile-atlas';
import type { WaterGround } from './water-ground.type';

const outdoorGround = (tiles: AreaTiles): WaterGround | null => {
  const words = areaWords(tiles);
  if (!hasOutdoorWater(tiles, words)) return null;
  const kinds = outdoorKinds();
  return {
    cols: tiles.cols, rows: tiles.rows, words, kinds,
    atlas: tileAtlas(tiles, words), falls: fallTiles(kinds), open: openWater(words, tiles.attributes, tiles.cols),
  };
};

export { outdoorGround };
