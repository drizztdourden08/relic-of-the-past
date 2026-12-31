/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { WideLevels } from './level-slope.type';
import { smoothLift } from './smooth-lift';

const liftOnFace = (wide: WideLevels, own: readonly number[]): ((x: number, y: number, height: number) => number) => {
  const { size, cells } = wide, levels = own.map((sheet) => Number(cells[sheet] ?? 0)), last = own.length - 1;

  const onSheet = (at: number, x: number, y: number): number => {
    const sheet = own[at] ?? 0, left = (sheet % size) * TILE_PX, top = Math.floor(sheet / size) * TILE_PX;
    return smoothLift(wide, Math.min(left + TILE_PX - 1, Math.max(left, x)), Math.min(top + TILE_PX - 1, Math.max(top, y)));
  };

  return (x, y, height) => {
    const lower = levels.findIndex((level) => height >= level);
    if (lower === -1 || lower === 0) return onSheet(lower === 0 ? 0 : last, x, y);
    const low = levels[lower] ?? 0, share = Math.min(1, Math.max(0, (height - low) / ((levels[lower - 1] ?? 0) - low)));
    return onSheet(lower, x, y) * (1 - share) + onSheet(lower - 1, x, y) * share;
  };
};

export { liftOnFace };
