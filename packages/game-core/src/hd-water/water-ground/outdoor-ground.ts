/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { areaWords } from './area-words';
import { hasOutdoorWater } from './has-outdoor-water';
import { kindsOf } from './kinds-of';
import { openWater } from './open-water';
import { outdoorNatures } from './outdoor-natures';
import { tileAtlas } from './tile-atlas';
import { OUTDOOR_COLORS, OUTDOOR_TONES } from './water-ground.constants';
import type { WaterGround } from './water-ground.type';
import { wetCells } from './wet-cells';

const outdoorGround = (tiles: AreaTiles): WaterGround | null => {
  const { cols, rows, attributes } = tiles, words = areaWords(tiles);
  if (!hasOutdoorWater(tiles, words)) return null;
  return {
    cols, rows, words, plane: 'ground', flow: [0, 0], kinds: kindsOf(OUTDOOR_COLORS, OUTDOOR_TONES),
    atlas: tileAtlas(tiles, words), natures: outdoorNatures(), open: openWater(wetCells(words, attributes), cols),
  };
};

export { outdoorGround };
