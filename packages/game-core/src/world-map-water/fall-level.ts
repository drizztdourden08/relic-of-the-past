/* @layer bridge-wasm @kind logic */
import { LOOP_TICKS, TILE_PX } from './world-map-water.constants';
import type { WaterField } from './world-map-water.type';

const FALL_TILES = 24;

const fallLevel = ({ size, course, isLight }: WaterField, at: number, tick: number): number => {
  const top = course[at] ?? 0;
  const down = Math.floor(at / size) - top;
  const fallen = Math.floor((tick * FALL_TILES * TILE_PX) / LOOP_TICKS) % TILE_PX;
  const from = (top + ((down - fallen + TILE_PX) % TILE_PX)) * size + (at % size);
  return isLight[from] ? 1 : 0;
};

export { fallLevel };
