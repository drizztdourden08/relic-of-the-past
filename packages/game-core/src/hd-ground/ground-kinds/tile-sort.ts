/* @layer bridge-wasm @kind logic */
import { EDGES, EDGES_DRY, INK, SOILS, SOILS_DRY } from './ground-kinds.constants';
import type { InkCount, TileFill, TileSort } from './ground-kinds.type';
import { isCutTile } from './is-cut-tile';

const isTall = (count: InkCount, all: number): boolean => count(INK.bladeLight) > 0 && count(INK.blade, INK.bladeGap, INK.bladeLight) === all;

const isSoil = (count: InkCount, { all, grass, hasDry }: TileFill): boolean => {
  const soil = count(...(hasDry ? SOILS_DRY : SOILS));
  return soil > 0 && soil + count(...(hasDry ? EDGES_DRY : EDGES)) + grass === all;
};

const isBush = (count: InkCount, all: number): boolean => count(INK.line) > 0 && count(INK.blade) > 0 && count(INK.line, INK.blade, INK.bladeGap) === all;

const tileSort = (count: InkCount, fill: TileFill): TileSort => {
  const { all } = fill;
  if (isCutTile(count, all)) return 'cut';
  if (isTall(count, all)) return 'tall';
  if (isSoil(count, fill)) return 'soil';
  return isBush(count, all) ? 'bush' : 'plain';
};

export { tileSort };
