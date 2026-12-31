/* @layer bridge-wasm @kind logic */
import { PIXELS_PER_STONE_STEP, STONE_PIXEL_WEIGHT, SURFACE_BYTES } from './ground-surfaces.constants';
import type { FloodRules, SurfaceStep } from './ground-surfaces.type';

const floodRoles = ({ width, bytes, isWanted, mayPass, onPiece }: FloodRules): SurfaceStep => {
  const pixels = bytes.length / SURFACE_BYTES, done = new Uint8Array(pixels), queue = new Int32Array(pixels);
  let end = 0, start = 0;
  const reach = (from: number, to: number, role: number): void => {
    if (to < 0 || to >= pixels || done[to] || bytes[to * SURFACE_BYTES] !== role || !mayPass(from, to, role)) return;
    done[to] = 1;
    queue[end] = to;
    end += 1;
  };
  const floodFrom = (first: number, role: number): void => {
    end = 0;
    reach(first, first, role);
    for (let next = 0; next < end; next += 1) {
      const at = queue[next] ?? 0;
      for (const step of [1, -1, width, -width]) reach(at, at + step, role);
    }
    onPiece(queue.subarray(0, end), role);
  };
  return () => {
    let counted = 0;
    for (; start < pixels && counted < PIXELS_PER_STONE_STEP; start += 1) {
      const role = bytes[start * SURFACE_BYTES] ?? 0;
      counted += 1;
      if (done[start] || !isWanted(role)) continue;
      floodFrom(start, role);
      counted += end * STONE_PIXEL_WEIGHT;
    }
    return start >= pixels;
  };
};

export { floodRoles };
