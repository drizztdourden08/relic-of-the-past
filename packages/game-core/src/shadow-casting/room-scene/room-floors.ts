/* @layer bridge-wasm @kind logic */
import { roomGroundLevelsOf } from '@rotp/game-data/light-data';
import { DEEPEST_FLOOR, RAIL_LOOK } from './room-scene.constants';
import type { RoomFloors } from './room-scene.type';

const floorOf = (cell: unknown): number | null => (typeof cell === 'number' && cell > DEEPEST_FLOOR ? cell : null);

const roomFloors = (room: number): RoomFloors | null => {
  const known = roomGroundLevelsOf(room);
  if (!known) return null;
  const upper = known.upper.cells, lower = known.lower?.cells ?? [];
  const railOf = (cell: number): number | null => {
    const beside = RAIL_LOOK.map((step) => floorOf(upper[cell + step])).find((level) => level !== null);
    return upper[cell] === 'wall' && floorOf(lower[cell]) !== null ? (beside ?? null) : null;
  };
  const isRail = upper.map((_, cell) => railOf(cell) !== null);
  const lowest = [...upper, ...lower].reduce<number>((least, cell) => Math.min(least, floorOf(cell) ?? 0), 0);
  const isPit = (cell: unknown): boolean => typeof cell === 'number' && cell <= DEEPEST_FLOOR;
  return {
    isRail,
    shown: upper.map((cell, at) => floorOf(cell) ?? railOf(at) ?? floorOf(lower[at]) ?? (isPit(cell) || isPit(lower[at]) ? lowest : null)),
    isStair: upper.map((cell, at) => cell === null || (cell === 'open' && lower[at] === null)),
    below: upper.map((cell, at) => (typeof cell === 'number' || isRail[at] ? floorOf(lower[at]) : null)),
  };
};

export { roomFloors };
