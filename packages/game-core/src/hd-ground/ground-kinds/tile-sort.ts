/* @layer bridge-wasm @kind logic */
import { INK } from './ground-kinds.constants';
import type { InkCount, TileSort } from './ground-kinds.type';
import { isCutTile } from './is-cut-tile';

const isTall = (count: InkCount, all: number): boolean => count(INK.bladeLight) > 0 && count(INK.blade, INK.bladeGap, INK.bladeLight) === all;

const isSoil = (count: InkCount, all: number, grass: number): boolean => {
  const soil = count(INK.soil, INK.soilDark);
  return soil > 0 && soil + count(INK.edge) + grass === all;
};

const isBush = (count: InkCount, all: number): boolean => count(INK.line) > 0 && count(INK.blade) > 0 && count(INK.line, INK.blade, INK.bladeGap) === all;

const tileSort = (count: InkCount, all: number, grass: number): TileSort => {
  if (isCutTile(count, all)) return 'cut';
  if (isTall(count, all)) return 'tall';
  if (isSoil(count, all, grass)) return 'soil';
  return isBush(count, all) ? 'bush' : 'plain';
};

export { tileSort };
