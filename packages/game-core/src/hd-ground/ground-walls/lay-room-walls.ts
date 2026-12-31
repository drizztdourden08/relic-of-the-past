/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { ROLE, SURFACE_BYTES } from '../ground-surfaces';
import type { SurfaceStep } from '../ground-surfaces';
import { FOOT_INKS, LEAST_CAVE_PX, ROOM_WALL, WALL, WALL_ROWS_PER_STEP } from './ground-walls.constants';
import type { RoomWallDraft } from './ground-walls.type';

const isWallInk = (ink: number): boolean => ink >= ROOM_WALL.first && ink <= ROOM_WALL.last;

const layRoomWalls = ({ width, entries, bytes, walls }: RoomWallDraft): SurfaceStep => {
  const cols = width / TILE_PX, height = entries.length / width;
  const wallAt = (at: number): number => walls[Math.floor(at / width / TILE_PX) * cols + Math.floor((at % width) / TILE_PX)] ?? WALL.none;
  const isCave = entries.reduce((sum, ink, at) => sum + (isWallInk(ink) && wallAt(at) !== WALL.none ? 1 : 0), 0) > LEAST_CAVE_PX;
  const roleOf = (ink: number, at: number): number | null => {
    if (!isCave) return isWallInk(ink) ? ROLE.block + ink - ROOM_WALL.first : null;
    if (wallAt(at) === WALL.none || (!isWallInk(ink) && !FOOT_INKS.has(ink))) return null;
    return wallAt(at) === WALL.still ? ROLE.caveStill : ROLE.cave;
  };
  let row = 0;
  return () => {
    for (const end = Math.min(height, row + WALL_ROWS_PER_STEP * TILE_PX); row < end; row += 1) {
      for (let at = row * width; at < (row + 1) * width; at += 1) {
        const role = bytes[at * SURFACE_BYTES] === ROLE.none ? roleOf(entries[at] ?? 0, at) : null;
        if (role !== null) bytes.set([role, 0, 0], at * SURFACE_BYTES);
      }
    }
    return row >= height;
  };
};

export { layRoomWalls };
