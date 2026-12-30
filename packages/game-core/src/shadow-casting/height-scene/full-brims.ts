/* @layer bridge-wasm @kind logic */
import { DEEP_WATER_ATTRIBUTE } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import { BRIM_ROWS, WIDEST_FALL } from './height-scene.constants';
import type { LevelCell } from './height-scene.type';

const fullBrims = (levels: readonly LevelCell[], { cols, attributes }: AreaPixels): LevelCell[] => {
  const isWater = (cell: number): boolean => attributes[cell] === DEEP_WATER_ATTRIBUTE;
  const isAboveFall = (cell: number): boolean => {
    let below = cell;
    while (isWater(below) && below - cell < BRIM_ROWS * cols) below += cols;
    return levels[below] === 'cliff';
  };
  const bankOf = (cell: number, way: 1 | -1): number | null => {
    for (let away = 1; away <= WIDEST_FALL; away += 1) {
      const level = levels[cell + way * away];
      if (!isWater(cell + way * away)) return typeof level === 'number' ? level : null;
    }
    return null;
  };
  return levels.map((level, cell) => {
    if (typeof level !== 'number' || !isWater(cell) || !isAboveFall(cell)) return level;
    const left = bankOf(cell, -1), right = bankOf(cell, 1);
    return left === null || right === null ? level : Math.max(level, Math.min(left, right));
  });
};

export { fullBrims };
