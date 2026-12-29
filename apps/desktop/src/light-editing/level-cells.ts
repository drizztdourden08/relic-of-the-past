/* @layer renderer-app @kind logic */
import type { GroundLevel, LevelValue } from '@rotp/game-core';

const levelCells = (levels: readonly GroundLevel[], cols: number): Map<number, LevelValue> => {
  const cells = new Map<number, LevelValue>();
  for (const { level, runs } of levels) {
    for (const [row, from, to] of runs) for (let col = from; col <= to; col += 1) cells.set(row * cols + col, level);
  }
  return cells;
};

export { levelCells };
