/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { WideLevels } from './level-slope.type';

const smoothLift = ({ size, lifts, isSolved }: WideLevels, x: number, y: number): number => {
  const col = Math.min(size - 1, Math.max(0, (x + 0.5) / TILE_PX - 0.5)), row = Math.min(size - 1, Math.max(0, (y + 0.5) / TILE_PX - 0.5));
  const left = Math.floor(col), top = Math.floor(row), aside = col - left, down = row - top;
  let sum = 0, weight = 0;
  for (let corner = 0; corner < 4; corner += 1) {
    const isRight = corner % 2 === 1, isLow = corner > 1, cell = Math.min(size - 1, top + (isLow ? 1 : 0)) * size + Math.min(size - 1, left + (isRight ? 1 : 0));
    if (isSolved[cell] !== 1) continue;
    const share = (isRight ? aside : 1 - aside) * (isLow ? down : 1 - down);
    sum += (lifts[cell] ?? 0) * share;
    weight += share;
  }
  return weight > 0 ? sum / weight : 0;
};

export { smoothLift };
