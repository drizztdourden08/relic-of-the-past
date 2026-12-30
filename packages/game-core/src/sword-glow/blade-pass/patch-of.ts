/* @layer bridge-wasm @kind logic */
import { HALO_PX, PATCH_SIDE } from '../sword-glow.constants';
import type { Blade, BladePatch } from '../sword-glow.type';

const patchOf = ({ pixels, hilt, tip }: Blade): BladePatch => {
  const left = Math.round((hilt[0] + tip[0] - PATCH_SIDE) / 2), top = Math.round((hilt[1] + tip[1] - PATCH_SIDE) / 2);
  const data = new Uint8Array(PATCH_SIDE * PATCH_SIDE * 2);
  for (const [x, y] of pixels) {
    const col = x - left, row = y - top;
    for (let down = -HALO_PX; down <= HALO_PX; down += 1) {
      for (let across = -HALO_PX; across <= HALO_PX; across += 1) {
        const c = col + across, r = row + down, near = 1 - Math.hypot(across, down) / (HALO_PX + 0.5);
        if (near <= 0 || c < 0 || r < 0 || c >= PATCH_SIDE || r >= PATCH_SIDE) continue;
        const at = (r * PATCH_SIDE + c) * 2;
        data[at + 1] = Math.max(data[at + 1] ?? 0, near * 255);
        if (across === 0 && down === 0) data[at] = 255;
      }
    }
  }
  return { data, left, top };
};

export { patchOf };
