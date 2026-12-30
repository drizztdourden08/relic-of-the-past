/* @layer bridge-wasm @kind logic */
import { baseShade } from './base-shade';
import type { StandingBase } from './room-scene.type';
import { BASE_REACH, ROOM_SIDE } from './room-scene.constants';

const baseField = (bases: readonly StandingBase[]): Float32Array => {
  const shade = new Float32Array(ROOM_SIDE * ROOM_SIDE);
  for (const base of bases) {
    const right = Math.min(ROOM_SIDE, base.right + BASE_REACH), below = Math.min(ROOM_SIDE, base.bottom + BASE_REACH);
    for (let y = Math.max(0, base.top - BASE_REACH); y < below; y += 1) {
      for (let x = Math.max(0, base.left - BASE_REACH); x < right; x += 1) {
        const at = y * ROOM_SIDE + x;
        shade[at] = Math.max(shade[at] ?? 0, baseShade(base, x + 0.5, y + 0.5));
      }
    }
  }
  return shade;
};

export { baseField };
