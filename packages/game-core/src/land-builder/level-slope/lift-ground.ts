/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { GroundBase } from '../../shadow-casting/height-scene';
import { sheetsOf } from './sheets-of';
import { smoothLift } from './smooth-lift';
import type { WideLevels } from './level-slope.type';

const LEAST_LIFT = 0.05;

const isLevelAround = ({ size, lifts, isSolved }: WideLevels, cell: number): boolean => {
  for (let down = -size; down <= size; down += size) for (let aside = -1; aside <= 1; aside += 1) if (isSolved[cell + down + aside] === 1 && Math.abs(lifts[cell + down + aside] ?? 0) > LEAST_LIFT) return false;
  return true;
};

const liftGround = (base: GroundBase, wide: WideLevels): GroundBase => {
  if (wide.lifts.every((lift) => Math.abs(lift) <= LEAST_LIFT)) return base;
  const { size, cells, isSolved } = wide, width = size * TILE_PX, heights = base.heights.slice(), plan = base.plan.slice(), sheets = sheetsOf(wide);

  const liftOnSheet = (sheet: number, x: number, y: number): number => {
    const left = (sheet % size) * TILE_PX, top = Math.floor(sheet / size) * TILE_PX;
    return smoothLift(wide, Math.min(left + TILE_PX - 1, Math.max(left, x)), Math.min(top + TILE_PX - 1, Math.max(top, y)));
  };

  const liftOnFace = (own: readonly number[], levels: readonly number[], at: { x: number; y: number; height: number }): number => {
    const lower = levels.findIndex((level) => at.height >= level), last = own.length - 1, below = lower === -1 ? last : lower, above = Math.max(0, lower === -1 ? last : lower - 1);
    const under = liftOnSheet(own[below] ?? 0, at.x, at.y);
    if (above === below) return under;
    const share = Math.min(1, Math.max(0, (at.height - (levels[below] ?? 0)) / ((levels[above] ?? 0) - (levels[below] ?? 0))));
    return under * (1 - share) + liftOnSheet(own[above] ?? 0, at.x, at.y) * share;
  };

  for (let cell = 0; cell < isSolved.length; cell += 1) {
    const isOpen = isSolved[cell] === 1, own = sheets.get(cell) ?? [];
    if (isOpen ? isLevelAround(wide, cell) : own.every((sheet) => isLevelAround(wide, sheet))) continue;
    const left = (cell % size) * TILE_PX, top = Math.floor(cell / size) * TILE_PX, levels = own.map((sheet) => Number(cells[sheet] ?? 0));
    for (let y = top; y < top + TILE_PX; y += 1) {
      for (let x = left; x < left + TILE_PX; x += 1) {
        const at = y * width + x, height = heights[at] ?? 0, level = plan[at] ?? 0, flat = isOpen ? smoothLift(wide, x, y) : 0;
        heights[at] = height + (isOpen ? flat : liftOnFace(own, levels, { x, y, height }));
        plan[at] = level + (isOpen ? flat : liftOnFace(own, levels, { x, y, height: level }));
      }
    }
  }
  return { ...base, heights, plan };
};

export { liftGround };
