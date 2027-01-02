/* @layer bridge-wasm @kind logic */
import type { StairBox } from '../../shadow-casting-types';
import { TILE_PX } from '../area-tiles';
import type { AreaSize, GroundBase } from './height-scene.type';
import { unitNormal } from './unit-normal';

const layStairs = (base: GroundBase, stairs: readonly StairBox[], { width }: AreaSize): GroundBase => {
  const { heights, plan, normalY } = base;
  const raise = (levels: Float32Array, [from, to]: readonly [number, number], rise: number): void => {
    for (let at = from; at < to; at += 1) levels[at] = (levels[at] ?? 0) + rise;
  };
  for (const { x, y, width: cols, height: rows, top, bottom } of stairs) {
    const fall = (top - bottom) / (rows * TILE_PX), turn = unitNormal(0, fall, 1);
    for (let down = 0; down < rows * TILE_PX; down += 1) {
      const from = (y * TILE_PX + down) * width + x * TILE_PX, rise = top - fall * (down + 0.5);
      for (const levels of new Set([heights, plan])) raise(levels, [from, from + cols * TILE_PX], rise);
      normalY.fill(turn.normalY, from, from + cols * TILE_PX);
    }
  }
  return base;
};

export { layStairs };
