/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import type { GroundScreen, LevelCell } from './height-scene.type';

const buildRuns = (out: LevelCell[], area: AreaPixels, levels: GroundScreen['levels']): void => {
  const isBuilt = new Set<number>();
  const build = (cell: number, height: number | 'sky' | null): void => {
    const under = out[cell];
    out[cell] = typeof height === 'number' && typeof under === 'number' ? under + height : 'cliff';
    isBuilt.add(cell);
  };
  for (const { level, runs } of levels) {
    for (const [row, from, to] of runs) for (let col = from; col <= to; col += 1) build(row * area.cols + col, level);
  }
  const isBetween = (cell: number, step: number): boolean => isBuilt.has(cell - step) && isBuilt.has(cell + step);
  const holes = [...isBuilt].flatMap((cell) => [cell + 1, cell + area.cols])
    .filter((cell) => !isBuilt.has(cell) && (isBetween(cell, 1) || isBetween(cell, area.cols)));
  for (const cell of holes) out[cell] = 'cliff';
};

export { buildRuns };
