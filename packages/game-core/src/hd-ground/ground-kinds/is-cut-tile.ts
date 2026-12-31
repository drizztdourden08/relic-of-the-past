/* @layer bridge-wasm @kind logic */
import { INK, LEAST_CUT_PX } from './ground-kinds.constants';
import type { InkCount } from './ground-kinds.type';

const isCutTile = (count: InkCount, all: number): boolean =>
  count(INK.bladeGap) >= LEAST_CUT_PX && count(INK.blade) > 0 && count(INK.blade, INK.bladeGap, INK.bladeLight) === all;

export { isCutTile };
