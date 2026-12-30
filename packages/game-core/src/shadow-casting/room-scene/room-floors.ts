/* @layer bridge-wasm @kind logic */
import { roomGroundLevelsOf } from '@rotp/game-data';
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
  return {
    isRail,
    shown: upper.map((cell, at) => floorOf(cell) ?? railOf(at) ?? floorOf(lower[at])),
    isStair: upper.map((cell, at) => cell === null || (cell === 'open' && lower[at] === null)),
    below: upper.map((cell, at) => (typeof cell === 'number' || isRail[at] ? floorOf(lower[at]) : null)),
  };
};

export { roomFloors };
