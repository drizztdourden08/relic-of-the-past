/* @layer bridge-wasm @kind logic */
import type { CliffSides, SeenLevel } from './height-scene.type';

const nearestKnown = (cols: number, isWall: (cell: number) => boolean, lone: ReadonlyMap<number, SeenLevel>, cells: number): Int32Array => {
  const from = new Int32Array(cells).fill(-1), queue: number[] = [];
  for (let cell = 0; cell < cells; cell += 1) {
    if (!isWall(cell) || lone.has(cell)) continue;
    from[cell] = cell;
    queue.push(cell);
  }
  for (const cell of queue) {
    const col = cell % cols;
    for (const next of [col > 0 ? cell - 1 : -1, col < cols - 1 ? cell + 1 : -1, cell - cols, cell + cols]) {
      if (next < 0 || next >= cells || from[next] !== -1 || !isWall(next)) continue;
      from[next] = from[cell] ?? -1;
      queue.push(next);
    }
  }
  return from;
};

const outerSides = (sides: CliffSides, lone: ReadonlyMap<number, SeenLevel>, { cols, isWall }: { cols: number; isWall: (cell: number) => boolean }): CliffSides => {
  const low = sides.low.slice(), high = sides.high.slice(), from = nearestKnown(cols, isWall, lone, low.length);
  const rises = Array.from(low, (value, cell) => (high[cell] ?? 0) - value).filter((rise) => rise > 0).sort((a, b) => a - b);
  const rise = rises[Math.floor(rises.length / 2)] ?? 0;
  for (const [cell, { level, down }] of lone) {
    const known = from[cell] ?? -1, isLike = known >= 0 && (sides.low[known] === level || sides.high[known] === level);
    const base = down < 0 ? level - rise : level;
    low[cell] = isLike ? sides.low[known] ?? 0 : base;
    high[cell] = isLike ? sides.high[known] ?? 0 : base + rise;
  }
  return { low, high };
};

export { outerSides };
