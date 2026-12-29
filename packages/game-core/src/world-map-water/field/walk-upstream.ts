/* @layer bridge-wasm @kind logic */
import { RIVER } from '../world-map-water.constants';
import { neighboursOf } from './neighbours-of';

const walkUpstream = (course: Uint16Array, from: readonly number[], water: Uint8Array, size: number): void => {
  let front = [...from];
  while (front.length > 0) {
    const next = new Set<number>();
    for (const at of front) {
      for (const beside of neighboursOf(at, size)) {
        const isStraight = Math.abs(beside - at) === 1 || Math.abs(beside - at) === size;
        const way = (course[at] ?? 0) + (isStraight ? RIVER.straight : RIVER.slanted);
        if (!water[beside] || way >= (course[beside] ?? 0)) continue;
        course[beside] = way;
        next.add(beside);
      }
    }
    front = [...next];
  }
};

export { walkUpstream };
