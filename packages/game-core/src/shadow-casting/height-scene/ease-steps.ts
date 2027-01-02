/* @layer bridge-wasm @kind logic */
import { DEEP_WATER_ATTRIBUTE, SHALLOW_WATER_ATTRIBUTE } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import { EASE_CELLS, LOWEST_CLIFF } from './height-scene.constants';
import type { LevelCell } from './height-scene.type';

const easeSteps = ({ cols, attributes }: AreaPixels, tiles: readonly LevelCell[], lifts?: Float32Array): LevelCell[] => {
  const isWet = (cell: number): boolean => attributes[cell] === DEEP_WATER_ATTRIBUTE || attributes[cell] === SHALLOW_WATER_ATTRIBUTE;
  const plainAt = (cell: number): number | null => {
    const tile = tiles[cell];
    return typeof tile === 'number' && !isWet(cell) ? tile : null;
  };
  const isStep = (cell: number, next: number): boolean => {
    const here = plainAt(cell), there = plainAt(next);
    return here !== null && there !== null && Math.abs(here + (lifts?.[cell] ?? 0) - there - (lifts?.[next] ?? 0)) >= LOWEST_CLIFF;
  };
  const steps = tiles.flatMap((_, cell) => ((cell % cols < cols - 1 && isStep(cell, cell + 1)) || isStep(cell, cell + cols) ? [cell] : []));
  const out = tiles.slice();
  const ease = (cell: number): void => {
    for (let down = -EASE_CELLS; down <= EASE_CELLS; down += 1) {
      for (let across = -EASE_CELLS; across <= EASE_CELLS; across += 1) {
        const near = cell + down * cols + across;
        if (Math.floor(near / cols) === Math.floor(cell / cols) + down && plainAt(near) !== null) out[near] = 'eased';
      }
    }
  };
  for (const cell of steps) ease(cell);
  return out;
};

export { easeSteps };
