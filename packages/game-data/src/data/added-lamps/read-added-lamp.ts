/* @layer shared-game-data @kind logic */
import { TILE_PX } from './added-lamps.constants';
import type { AddedLamp, AddedLampRow, LampDrawing } from './added-lamps.type';

const readAddedLamp = (drawings: readonly LampDrawing[], [index, left, top]: AddedLampRow): AddedLamp[] => {
  const drawing = drawings[index];
  if (!drawing) return [];
  const { kind, faces, cols, rows, flame: [across, down], above, words } = drawing;
  return [{
    kind, faces, left, top, above,
    x: left + across,
    y: top + down,
    width: cols * TILE_PX,
    height: rows * TILE_PX,
    words: Array.from({ length: rows }, (_, row) => words.slice(row * cols, (row + 1) * cols)),
  }];
};

export { readAddedLamp };
