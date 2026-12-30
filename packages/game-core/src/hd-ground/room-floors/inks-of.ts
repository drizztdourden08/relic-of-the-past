/* @layer bridge-wasm @kind logic */
import { floorKey } from './floor-key';
import { FLOOR, ROOM_INKS } from './room-floors.constants';
import type { FloorInks, FloorPicture } from './room-floors.type';

const timesUsed = (cells: readonly FloorPicture[]): Map<FloorPicture, number> => {
  const uses = new Map<FloorPicture, number>();
  for (const cell of cells) if (cell.floor !== FLOOR.none) uses.set(cell, (uses.get(cell) ?? 0) + 1);
  return uses;
};

const byUse = (count: Uint32Array): number[] => {
  const used = (ink: number): number => count[ink] ?? 0;
  return [...count.keys()].filter((ink) => used(ink) > 0).sort((one, other) => used(other) - used(one));
};

const inksOf = (cells: readonly FloorPicture[]): Map<number, FloorInks> => {
  const counts = new Map<number, Uint32Array>(), found = new Map<number, FloorInks>();
  for (const [picture, times] of timesUsed(cells)) {
    const { floor, row, entries } = picture, key = floorKey(picture), count = counts.get(key) ?? new Uint32Array(ROOM_INKS);
    counts.set(key, count);
    for (const ink of entries) count[ink] = (count[ink] ?? 0) + times;
    const inks = byUse(count), [base = 0, next = base] = inks;
    found.set(key, { floor, row, base, next, inks });
  }
  return found;
};

export { inksOf };
