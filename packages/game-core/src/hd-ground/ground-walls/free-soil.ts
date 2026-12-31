/* @layer bridge-wasm @kind logic */
import { ROLE, SURFACE_BYTES } from '../ground-surfaces';
import type { SurfaceStep } from '../ground-surfaces';
import { CLIFF_ROLES, ROCK_INKS, SCAN_PER_STEP } from './ground-walls.constants';
import type { WallDraft } from './ground-walls.type';

const freeSoil = ({ width, entries, bytes, knownRole }: WallDraft): SurfaceStep => {
  const roleAt = (at: number): number => bytes[at * SURFACE_BYTES] ?? 0, isRock = (at: number): boolean => CLIFF_ROLES.has(roleAt(at));
  const height = entries.length / width, waiting: number[] = [];
  const free = (at: number): void => {
    if (at < 0 || at >= entries.length || entries[at] !== ROCK_INKS.lip || !isRock(at)) return;
    bytes[at * SURFACE_BYTES] = ROLE.none;
    waiting.push(at);
  };
  const isRim = (at: number): boolean => at < width || at >= (height - 1) * width || at % width === 0 || at % width === width - 1;
  const start = (at: number): void => {
    if (entries[at] !== ROCK_INKS.lip) return;
    if (!isRock(at)) waiting.push(at);
    else if (isRim(at) && knownRole(at) === ROLE.none) free(at);
  };
  let next = 0;
  return () => {
    for (const end = Math.min(entries.length, next + SCAN_PER_STEP); next < end; next += 1) start(next);
    for (let left = SCAN_PER_STEP; left > 0 && waiting.length > 0; left -= 1) {
      const at = waiting.pop() ?? 0;
      for (const step of [1, -1, width, -width]) free(at + step);
    }
    return next >= entries.length && waiting.length === 0;
  };
};

export { freeSoil };
