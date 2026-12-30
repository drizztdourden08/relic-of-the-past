/* @layer bridge-wasm @kind logic */
import type { CliffSides, SeenLevel } from './height-scene.type';

const outerSides = (sides: CliffSides, lone: ReadonlyMap<number, SeenLevel>): CliffSides => {
  const low = sides.low.slice(), high = sides.high.slice();
  const rises = Array.from(low, (value, cell) => (high[cell] ?? 0) - value).filter((rise) => rise > 0).sort((a, b) => a - b);
  const rise = rises[Math.floor(rises.length / 2)] ?? 0;
  for (const [cell, { level, down }] of lone) {
    low[cell] = down < 0 ? level - rise : level;
    high[cell] = down < 0 ? level : level + rise;
  }
  return { low, high };
};

export { outerSides };
