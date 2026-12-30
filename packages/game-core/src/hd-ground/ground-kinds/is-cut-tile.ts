/* @layer bridge-wasm @kind logic */
import { INK, LEAST_CUT_PX } from './ground-kinds.constants';

const isCutTile = (count: (...inks: number[]) => number, all: number): boolean =>
  count(INK.bladeGap) >= LEAST_CUT_PX && count(INK.blade) > 0 && count(INK.blade, INK.bladeGap, INK.bladeLight) === all;

export { isCutTile };
