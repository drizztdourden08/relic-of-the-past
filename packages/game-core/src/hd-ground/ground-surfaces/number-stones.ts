/* @layer bridge-wasm @kind logic */
import { brightness } from './brightness';
import { diceOf } from './dice-of';
import { floodRoles } from './flood-roles';
import { NUMBERED_STONES, ROLE, SURFACE_BYTES, WHOLE_STONE_PX } from './ground-surfaces.constants';
import type { SurfaceDraft, SurfaceStep } from './ground-surfaces.type';

const numberStones = ({ width, entries, palette, bytes, from: [left, top] }: SurfaceDraft): SurfaceStep => {
  const lights = Float32Array.from(palette, brightness), lightOf = (at: number): number => lights[entries[at] ?? 0] ?? 0;
  return floodRoles({
    width, bytes,
    isWanted: (role) => NUMBERED_STONES.has(role),
    mayPass: (from, to, role) => role !== ROLE.plank || Math.abs(from - to) !== 1 || lightOf(to) <= lightOf(from),
    onPiece: (piece, role) => {
      const first = piece[0] ?? 0, isWhole = piece.length > WHOLE_STONE_PX && role !== ROLE.board;
      const own = isWhole ? 0 : 1 + (diceOf(left + (first % width), top + Math.floor(first / width)) % 255);
      for (const at of piece) bytes[at * SURFACE_BYTES + 2] = own;
    },
  });
};

export { numberStones };
