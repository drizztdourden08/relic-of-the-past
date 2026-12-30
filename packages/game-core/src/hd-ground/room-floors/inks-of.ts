/* @layer bridge-wasm @kind logic */
import { floorKey } from './floor-key';
import { FLOOR, ROOM_INKS } from './room-floors.constants';
import type { FloorInks, FloorPicture } from './room-floors.type';

const inksOf = (cells: readonly FloorPicture[]): Map<number, FloorInks> => {
  const uses = new Map<FloorPicture, number>(), counts = new Map<number, Uint32Array>(), found = new Map<number, FloorInks>();
  for (const cell of cells) if (cell.floor !== FLOOR.none) uses.set(cell, (uses.get(cell) ?? 0) + 1);
  for (const [picture, times] of uses) {
    const key = floorKey(picture), count = counts.get(key) ?? new Uint32Array(ROOM_INKS);
    counts.set(key, count);
    for (const ink of picture.entries) count[ink] = (count[ink] ?? 0) + times;
    const inks = [...count.keys()].filter((ink) => count[ink]).sort((one, other) => (count[other] ?? 0) - (count[one] ?? 0));
    found.set(key, { floor: picture.floor, row: picture.row, base: inks[0] ?? 0, next: inks[1] ?? inks[0] ?? 0, inks });
  }
  return found;
};

export { inksOf };
