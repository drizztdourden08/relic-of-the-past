/* @layer renderer-app @kind logic */
import type { GroundLevel } from '@rotp/game-core';
import type { LevelValue } from './light-editing.type';

const levelCells = (levels: readonly GroundLevel[], cols: number): Map<number, LevelValue> => {
  const cells = new Map<number, LevelValue>();
  for (const { level, runs } of levels) {
    for (const [row, from, to] of runs) for (let col = from; col <= to; col += 1) cells.set(row * cols + col, level);
  }
  return cells;
};

export { levelCells };
