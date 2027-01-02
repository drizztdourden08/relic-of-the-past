/* @layer bridge-wasm @kind logic */
import type { GroundCell } from '@rotp/game-data';
import { joinedLevelsOf } from '@rotp/game-data/light-data';
import { levelSlopeOf } from '../level-slope';
import type { SideLifts, WideLevels } from '../level-slope';
import { grownOver } from './grown-over';
import { rimOffsets } from './rim-offsets';
import { RIM_TILES } from './rimmed-land.constants';
import type { AreaLevels, KnownCell, LandPart, RimLook } from './rimmed-land.type';

const ownLift = ({ left, right, top, bottom }: SideLifts, col: number, row: number, size: number): number => {
  const inside = (at: number): number => Math.min(size - 1, Math.max(0, at));
  if (col < 0) return left[inside(row)] ?? 0;
  if (col >= size) return right[inside(row)] ?? 0;
  return (row < 0 ? top : bottom)[inside(col)] ?? 0;
};

const valuesAt = (known: AreaLevels | undefined, at: number): { level: GroundCell; lift: number } => ({ level: known?.levels?.cells[at] ?? null, lift: known?.slope?.lifts[at] ?? 0 });

const rimmedGrid = (parts: readonly [LandPart, ...LandPart[]], look: RimLook): WideLevels | undefined => {
  const [{ area, pixels }] = parts, own = joinedLevelsOf(area, pixels.attributes), slope = levelSlopeOf(area), size = pixels.cols + 2 * RIM_TILES;
  if (own?.size !== pixels.cols || !slope) return undefined;
  const known = new Map<number, AreaLevels>(parts.map((part) => [part.area, { levels: joinedLevelsOf(part.area, part.pixels.attributes), slope: levelSlopeOf(part.area) }])), lifts = new Float32Array(size * size), isSolved = new Uint8Array(size * size);
  const cells = Array.from({ length: size * size }, (_, cell): KnownCell => {
    const { part, col, row, isReal } = look(cell % size, Math.floor(cell / size)), at = row * part.pixels.cols + col, { level, lift } = valuesAt(known.get(part.area), at);
    const mine = part.area === area ? lift : ownLift(slope.sides, (cell % size) - RIM_TILES, Math.floor(cell / size) - RIM_TILES, pixels.cols);
    return { level, lift, mine, picture: part.pixels.hashes[at] ?? 0, area: part.area, isSolved: typeof level === 'number' && isReal };
  });
  const offsets = rimOffsets(cells, area, size);
  for (const [cell, { lift, isSolved: isKnown }] of cells.entries()) {
    isSolved[cell] = Number(isKnown);
    if (isKnown) lifts[cell] = lift - (offsets[cell] ?? 0);
  }
  const levelled = cells.map(({ level, picture, area: of }, cell) => ({ level: typeof level === 'number' ? level + (offsets[cell] ?? 0) : level, picture, area: of }));
  return { size, cells: grownOver(levelled, size), lifts, isSolved };
};

export { rimmedGrid };
