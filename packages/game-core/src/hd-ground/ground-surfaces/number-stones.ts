/* @layer bridge-wasm @kind logic */
import { brightness } from './brightness';
import { PIXELS_PER_STONE_STEP, ROLE, STONE_PIXEL_WEIGHT, SURFACE_BYTES, WHOLE_STONE_PX } from './ground-surfaces.constants';
import type { SurfaceDraft, SurfaceStep } from './ground-surfaces.type';

const isStone = (role: number): boolean => role === ROLE.face || role === ROLE.plank || role === ROLE.small || role === ROLE.board;

const diceOf = (x: number, y: number): number => {
  let seed = Math.imul(x + 7, 0x9e3779b1) ^ Math.imul(y + 13, 0x85ebca77);
  seed ^= seed >>> 15;
  seed = Math.imul(seed, 0x2c1b3c6d);
  return 1 + (((seed ^ (seed >>> 12)) >>> 8) % 255);
};

const numberStones = ({ width, entries, palette, bytes, from: [left, top] }: SurfaceDraft): SurfaceStep => {
  const done = new Uint8Array(entries.length), queue = new Int32Array(entries.length), lights = Float32Array.from(palette, brightness);
  const lightOf = (at: number): number => lights[entries[at] ?? 0] ?? 0;
  let end = 0, start = 0;
  const reach = (from: number, to: number, role: number): void => {
    if (to < 0 || to >= entries.length || done[to] || bytes[to * SURFACE_BYTES] !== role) return;
    if (role === ROLE.plank && Math.abs(from - to) === 1 && lightOf(to) > lightOf(from)) return;
    done[to] = 1;
    queue[end] = to;
    end += 1;
  };
  const numberFrom = (first: number, role: number): void => {
    end = 0;
    reach(first, first, role);
    for (let next = 0; next < end; next += 1) {
      const at = queue[next] ?? 0;
      for (const step of [1, -1, width, -width]) reach(at, at + step, role);
    }
    const own = end > WHOLE_STONE_PX && role !== ROLE.board ? 0 : diceOf(left + (first % width), top + Math.floor(first / width));
    for (let next = 0; next < end; next += 1) bytes[(queue[next] ?? 0) * SURFACE_BYTES + 2] = own;
  };
  return () => {
    let counted = 0;
    for (; start < entries.length && counted < PIXELS_PER_STONE_STEP; start += 1) {
      const role = bytes[start * SURFACE_BYTES] ?? 0;
      counted += 1;
      if (done[start] || !isStone(role)) continue;
      numberFrom(start, role);
      counted += end * STONE_PIXEL_WEIGHT;
    }
    return start >= entries.length;
  };
};

export { numberStones };
