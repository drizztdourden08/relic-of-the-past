/* @layer bridge-wasm @kind logic */
import { fieldBox } from './field-box';
import { NEAR_WEIGHT, PART_TILES, RING_TILES } from './ground-spikes.constants';
import type { FloorPattern, TileBox } from './ground-spikes.type';
import { isInBox } from './is-in-box';

const floorAround = (field: readonly number[], cols: number, patternsIn: (box: TileBox) => readonly FloorPattern[]): FloorPattern | null => {
  const near = fieldBox(field, cols, { ring: RING_TILES, part: 1 });
  const scoreOf = ({ isHere }: FloorPattern): number => isHere.reduce((sum, here, cell) => sum + (here ? 1 + (isInBox(near, cell, cols) ? NEAR_WEIGHT : 0) : 0), 0);
  const bestIn = (part: number): FloorPattern | null => {
    const patterns = patternsIn(fieldBox(field, cols, { ring: 0, part })), scores = patterns.map(scoreOf);
    return patterns[scores.indexOf(Math.max(...scores))] ?? null;
  };
  return bestIn(PART_TILES) ?? bestIn(cols);
};

export { floorAround };
