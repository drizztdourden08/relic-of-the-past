/* @layer bridge-wasm @kind logic */
import { PIXELS_PER_LAND_STEP, SURFACE_BYTES, UNKNOWN_LAND } from './ground-surfaces.constants';
import type { SurfaceDraft, SurfaceStep } from './ground-surfaces.type';

const layLand = ({ width, bytes, entries }: SurfaceDraft, landOf: (at: number) => number): SurfaceStep => {
  const land = new Uint8Array(entries.length).fill(UNKNOWN_LAND), queue = new Int32Array(entries.length);
  let start = 0, head = 0, end = 0;
  const reach = (at: number, own: number): void => {
    if (at < 0 || at >= land.length || land[at] !== UNKNOWN_LAND) return;
    land[at] = own;
    bytes[at * SURFACE_BYTES + 3] = own;
    queue[end] = at;
    end += 1;
  };
  const seed = (): void => {
    for (const stop = Math.min(land.length, start + PIXELS_PER_LAND_STEP); start < stop; start += 1) {
      const own = landOf(start);
      if (own !== UNKNOWN_LAND) reach(start, own);
    }
  };
  const spread = (): void => {
    for (const stop = Math.min(end, head + PIXELS_PER_LAND_STEP); head < stop; head += 1) {
      const at = queue[head] ?? 0, col = at % width, own = land[at] ?? 0;
      if (col > 0) reach(at - 1, own);
      if (col < width - 1) reach(at + 1, own);
      reach(at - width, own);
      reach(at + width, own);
    }
  };
  return () => {
    if (start < land.length) seed();
    else spread();
    return start >= land.length && head >= end;
  };
};

export { layLand };
