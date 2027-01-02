/* @layer bridge-wasm @kind logic */
import { movingPictures, stillPictures } from '../../land-builder';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { areaWords, hasOutdoorWater, kindsOf, tileAtlas } from '../water-ground';
import type { WaterArea } from './joined-water.type';

const readWaterArea = (area: number, tiles: AreaTiles, isSettled: boolean): WaterArea => {
  const words = areaWords(tiles), { cols, rows, attributes, cgram } = tiles;
  return {
    area, home: areaHome(area), cols, rows, words, pictures: stillPictures(tiles), moving: isSettled ? null : movingPictures(tiles), atlas: tileAtlas(tiles, words), attributes: attributes.slice(), palette: cgram.slice(), kinds: kindsOf('outdoors', cgram), hasWater: hasOutdoorWater(tiles, words),
  };
};

export { readWaterArea };
