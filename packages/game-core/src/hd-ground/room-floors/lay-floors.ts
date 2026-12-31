/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { SURFACE_BYTES } from '../ground-surfaces';
import { floorKey } from './floor-key';
import { markFloor } from './mark-floor';
import { ROOM_COLS, ROWS_PER_STEP } from './room-floors.constants';
import type { FloorMarks, RoomDraft } from './room-floors.type';

const layFloors = ({ cells, inks, kinds, entries, width, surface: { bytes, pairs, floors } }: RoomDraft): (() => boolean) => {
  const marks = new Map<number, FloorMarks | null>([...inks].map(([key, floor]) => [key, markFloor(floor, floors ?? [], pairs)]));
  const layPixel = (to: number, ink: number, own: FloorMarks | null | undefined): void => {
    entries[to] = ink;
    if (!own) return;
    kinds[to] = own.kind;
    bytes.set(own.bytesOf(ink), to * SURFACE_BYTES);
  };
  let row = 0;
  return () => {
    for (const end = row + ROWS_PER_STEP; row < end; row += 1) {
      for (let col = 0; col < ROOM_COLS; col += 1) {
        const cell = cells[row * ROOM_COLS + col], own = cell && marks.get(floorKey(cell)), from = (row * width + col) * TILE_PX;
        cell?.entries.forEach((ink, at) => layPixel(from + Math.floor(at / TILE_PX) * width + (at % TILE_PX), ink, own));
      }
    }
    return row >= ROOM_COLS;
  };
};

export { layFloors };
