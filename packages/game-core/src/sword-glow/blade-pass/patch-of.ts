/* @layer bridge-wasm @kind logic */
import { PATCH_SIDE } from '../sword-glow.constants';
import type { Blade, BladePatch } from '../sword-glow.type';
import { HALO_STEPS } from './halo-steps.constants';

const isInside = (col: number, row: number): boolean => Math.min(col, row) >= 0 && Math.max(col, row) < PATCH_SIDE;

const patchOf = ({ pixels, hilt, tip }: Blade): BladePatch => {
  const left = Math.round((hilt[0] + tip[0] - PATCH_SIDE) / 2), top = Math.round((hilt[1] + tip[1] - PATCH_SIDE) / 2);
  const data = new Uint8Array(PATCH_SIDE * PATCH_SIDE * 2);
  for (const [x, y] of pixels) {
    if (!isInside(x - left, y - top)) continue;
    data[((y - top) * PATCH_SIDE + x - left) * 2] = 255;
    for (const [across, down, near] of HALO_STEPS) {
      const col = x - left + across, row = y - top + down, at = (row * PATCH_SIDE + col) * 2 + 1;
      if (isInside(col, row)) data[at] = Math.max(data[at] ?? 0, near * 255);
    }
  }
  return { data, left, top };
};

export { patchOf };
