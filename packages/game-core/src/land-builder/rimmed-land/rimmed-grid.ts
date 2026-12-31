/* @layer bridge-wasm @kind logic */
import { joinedLevelsOf } from '@rotp/game-data/light-data';
import type { GroundLevels } from '@rotp/game-data';
import { nearestLift } from '../level-slope';
import type { SideLifts } from '../level-slope';
import { grownOver } from './grown-over';
import { RIM_TILES } from './rimmed-land.constants';
import type { LandPart, RimLook } from './rimmed-land.type';

const liftBeside = ({ left, right, top, bottom }: SideLifts, col: number, row: number, size: number): number => {
  if (col < 0) return nearestLift(left, row);
  if (col >= size) return nearestLift(right, row);
  if (row < 0) return nearestLift(top, col);
  return row >= size ? nearestLift(bottom, col) : 0;
};

const rimmedGrid = (parts: readonly [LandPart, ...LandPart[]], look: RimLook, lifts: SideLifts): GroundLevels | undefined => {
  const [{ area, pixels }] = parts, own = joinedLevelsOf(area), size = pixels.cols + 2 * RIM_TILES;
  if (own?.size !== pixels.cols) return undefined;
  const known = new Map(parts.map((part) => [part.area, joinedLevelsOf(part.area)]));
  const cells = Array.from({ length: size * size }, (_, cell) => {
    const { part, col, row } = look(cell % size, Math.floor(cell / size)), levels = known.get(part.area), level = levels?.cells[row * levels.size + col] ?? null;
    const step = part.area === area ? 0 : 2 * liftBeside(lifts, (cell % size) - RIM_TILES, Math.floor(cell / size) - RIM_TILES, pixels.cols);
    return { level: typeof level === 'number' ? level - step : level, picture: part.pixels.hashes[row * part.pixels.cols + col] ?? 0, area: part.area };
  });
  return { size, base: 0, cells: grownOver(cells, size) };
};

export { rimmedGrid };
