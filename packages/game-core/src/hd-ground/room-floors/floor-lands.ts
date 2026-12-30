/* @layer bridge-wasm @kind logic */
import type { FloorLand } from '../ground-surfaces';
import { EARTH_SLOTS, FLOOR, SAND_SLOT } from './room-floors.constants';
import type { FloorInks } from './room-floors.type';

const floorLands = (floors: Iterable<FloorInks>): FloorLand[] => {
  const all = [...floors], sands = all.filter(({ floor }) => floor === FLOOR.sand), earths = all.filter(({ floor }) => floor === FLOOR.earth);
  const free = EARTH_SLOTS.filter((slot) => sands.length === 0 || slot !== SAND_SLOT);
  return [
    ...sands.slice(0, 1).map(({ row, base, inks }) => ({ slot: SAND_SLOT, row, isSand: true, base, inks })),
    ...earths.slice(0, free.length).map(({ row, base, inks }, at) => ({ slot: free[at] ?? 0, row, isSand: false, base, inks })),
  ];
};

export { floorLands };
