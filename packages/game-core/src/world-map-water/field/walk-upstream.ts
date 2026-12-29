/* @layer bridge-wasm @kind logic */
import { RIVER } from '../world-map-water.constants';
import type { WaterGround } from '../world-map-water.type';
import { neighboursOf } from './neighbours-of';

const walkUpstream = (course: Uint16Array, from: readonly number[], { water, size }: WaterGround): void => {
  const reachFrom = (at: number): number[] => neighboursOf(at, size).filter((beside) => {
    const isStraight = Math.abs(beside - at) === 1 || Math.abs(beside - at) === size;
    const way = (course[at] ?? 0) + (isStraight ? RIVER.straight : RIVER.slanted);
    if (!water[beside] || way >= (course[beside] ?? 0)) return false;
    course[beside] = way;
    return true;
  });
  let front = [...from];
  while (front.length > 0) front = [...new Set(front.flatMap(reachFrom))];
};

export { walkUpstream };
