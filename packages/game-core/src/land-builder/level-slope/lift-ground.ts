/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { GroundBase } from '../../shadow-casting/height-scene';
import type { LevelSlope } from './level-slope.type';

interface WideLand {
  width: number;
  rim: number;
}

const liftGround = (base: GroundBase, { size, lifts }: LevelSlope, { width, rim }: WideLand): GroundBase => {
  if (lifts.every((lift) => lift === 0)) return base;
  const heights = base.heights.slice(), plan = base.plan.slice(), rows = heights.length / width, last = size - 1;
  const placeOf = (pixel: number): number => Math.min(last, Math.max(0, (pixel - rim + 0.5) / TILE_PX - 0.5));
  for (let y = 0; y < rows; y += 1) {
    const row = placeOf(y), upper = Math.floor(row), lower = Math.min(last, upper + 1), down = row - upper;
    for (let x = 0; x < width; x += 1) {
      const col = placeOf(x), left = Math.floor(col), right = Math.min(last, left + 1), aside = col - left, at = y * width + x;
      const above = (lifts[upper * size + left] ?? 0) * (1 - aside) + (lifts[upper * size + right] ?? 0) * aside, below = (lifts[lower * size + left] ?? 0) * (1 - aside) + (lifts[lower * size + right] ?? 0) * aside;
      const lift = above * (1 - down) + below * down;
      heights[at] = (heights[at] ?? 0) + lift;
      plan[at] = (plan[at] ?? 0) + lift;
    }
  }
  return { ...base, heights, plan };
};

export { liftGround };
