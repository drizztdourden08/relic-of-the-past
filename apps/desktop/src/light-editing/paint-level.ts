/* @layer renderer-app @kind logic */
import type { GroundLevel, ScreenShadowData, TileRun } from '@rotp/game-core';
import type { LevelValue } from './light-editing.type';
import { levelCells } from './level-cells';

const runsOf = (cells: readonly number[], cols: number): TileRun[] => {
  const runs: TileRun[] = [];
  for (const cell of cells) {
    const col = cell % cols, row = Math.floor(cell / cols), last = runs.at(-1);
    if (last?.[0] === row && last[2] === col - 1) last[2] = col;
    else runs.push([row, col, col]);
  }
  return runs;
};

const paintLevel = (screen: ScreenShadowData, cols: number, cells: Iterable<number>, level: LevelValue | 'none'): ScreenShadowData => {
  const painted = levelCells(screen.levels, cols);
  for (const cell of cells) {
    if (level === 'none') painted.delete(cell);
    else painted.set(cell, level);
  }
  const byLevel = new Map<LevelValue, number[]>();
  for (const [cell, value] of [...painted].sort(([a], [b]) => a - b)) byLevel.set(value, [...(byLevel.get(value) ?? []), cell]);
  const levels: GroundLevel[] = [...byLevel].map(([value, list]) => ({ level: value, runs: runsOf(list, cols) }));
  return { ...screen, levels };
};

export { paintLevel };
