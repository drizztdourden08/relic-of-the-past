/* @layer bridge-wasm @kind logic */
import { INK } from './ground-kinds.constants';
import type { TileSort } from './ground-kinds.type';
import { isCutTile } from './is-cut-tile';

type Count = (...inks: number[]) => number;

const isTall = (count: Count, all: number): boolean => count(INK.bladeLight) > 0 && count(INK.blade, INK.bladeGap, INK.bladeLight) === all;

const isSoil = (count: Count, all: number, grass: number): boolean => {
  const soil = count(INK.soil, INK.soilDark);
  return soil > 0 && soil + count(INK.edge) + grass === all;
};

const isBush = (count: Count, all: number): boolean => count(INK.line) > 0 && count(INK.blade) > 0 && count(INK.line, INK.blade, INK.bladeGap) === all;

const tileSort = (count: Count, all: number, grass: number): TileSort => {
  if (isCutTile(count, all)) return 'cut';
  if (isTall(count, all)) return 'tall';
  if (isSoil(count, all, grass)) return 'soil';
  return isBush(count, all) ? 'bush' : 'plain';
};

export { tileSort };
