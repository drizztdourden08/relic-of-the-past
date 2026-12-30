/* @layer bridge-wasm @kind logic */
import { LOWEST_CLIFF } from './height-scene.constants';
import type { CliffSides, SeenLevel } from './height-scene.type';
import { nearestWall } from './nearest-wall';

const usualRise = ({ low, high }: CliffSides): number => {
  const rises = Array.from(low, (value, cell) => (high[cell] ?? 0) - value).filter((rise) => rise > 0).sort((a, b) => a - b);
  return rises[Math.floor(rises.length / 2)] ?? 0;
};

const outerSides = (sides: CliffSides, lone: ReadonlyMap<number, SeenLevel>, { cols, walls }: { cols: number; walls: Uint8Array }): CliffSides => {
  const low = sides.low.slice(), high = sides.high.slice(), from = nearestWall(cols, walls, (cell) => !lone.has(cell) && (sides.high[cell] ?? 0) - (sides.low[cell] ?? 0) >= LOWEST_CLIFF), rise = usualRise(sides);
  const pairOf = (cell: number, { level, across, down }: SeenLevel): readonly [low: number, high: number] => {
    const known = from[cell] ?? -1, pair = [sides.low[known] ?? NaN, sides.high[known] ?? NaN] as const;
    if (across !== 0 ? pair.includes(level) : pair[down < 0 ? 1 : 0] === level) return pair;
    return down < 0 ? [level - rise, level] : [level, level + rise];
  };
  for (const [cell, seen] of lone) [low[cell], high[cell]] = pairOf(cell, seen);
  return { low, high };
};

export { outerSides };
