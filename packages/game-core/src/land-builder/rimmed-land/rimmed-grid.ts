/* @layer bridge-wasm @kind logic */
import { joinedLevelsOf } from '@rotp/game-data/light-data';
import type { GroundLevels } from '@rotp/game-data';
import { grownOver } from './grown-over';
import { RIM_TILES } from './rimmed-land.constants';
import type { LandPart, RimLook } from './rimmed-land.type';

const rimmedGrid = (parts: readonly [LandPart, ...LandPart[]], look: RimLook): GroundLevels | undefined => {
  const [{ area, pixels }] = parts, own = joinedLevelsOf(area), size = pixels.cols + 2 * RIM_TILES;
  if (own?.size !== pixels.cols) return undefined;
  const known = new Map(parts.map((part) => [part.area, joinedLevelsOf(part.area)]));
  const cells = Array.from({ length: size * size }, (_, cell) => {
    const { part, col, row } = look(cell % size, Math.floor(cell / size)), levels = known.get(part.area);
    return { level: levels?.cells[row * levels.size + col] ?? null, picture: part.pixels.hashes[row * part.pixels.cols + col] ?? 0, area: part.area };
  });
  return { size, base: own.base, cells: grownOver(cells, size) };
};

export { rimmedGrid };
