/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { GroundBase } from '../../shadow-casting/height-scene';
import { LEAST_LIFT } from './level-slope.constants';
import type { WideLevels } from './level-slope.type';
import { liftOnFace } from './lift-on-face';
import { sheetsOf } from './sheets-of';
import { smoothLift } from './smooth-lift';

const isLevelAround = ({ size, lifts, isSolved }: WideLevels, cell: number): boolean => {
  for (let down = -size; down <= size; down += size) for (let aside = -1; aside <= 1; aside += 1) if (isSolved[cell + down + aside] === 1 && Math.abs(lifts[cell + down + aside] ?? 0) > LEAST_LIFT) return false;
  return true;
};

const liftGround = (base: GroundBase, wide: WideLevels): GroundBase => {
  if (wide.lifts.every((lift) => Math.abs(lift) <= LEAST_LIFT)) return base;
  const { size, isSolved } = wide, width = size * TILE_PX, heights = base.heights.slice(), plan = base.plan.slice(), sheets = sheetsOf(wide);

  const liftCell = (cell: number, liftAt: (x: number, y: number, height: number) => number): void => {
    const left = (cell % size) * TILE_PX, top = Math.floor(cell / size) * TILE_PX;
    for (let y = top; y < top + TILE_PX; y += 1) {
      for (let x = left; x < left + TILE_PX; x += 1) {
        const at = y * width + x, height = heights[at] ?? 0, level = plan[at] ?? 0, lift = liftAt(x, y, height);
        heights[at] = height + lift;
        plan[at] = level + (level === height ? lift : liftAt(x, y, level));
      }
    }
  };

  for (const [cell, solved] of isSolved.entries()) {
    const own = sheets.get(cell) ?? [];
    if ((solved === 1 ? [cell] : own).every((one) => isLevelAround(wide, one))) continue;
    liftCell(cell, solved === 1 ? (x, y) => smoothLift(wide, x, y) : liftOnFace(wide, own));
  }
  return { ...base, heights, plan };
};

export { liftGround };
