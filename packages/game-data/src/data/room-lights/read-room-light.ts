/* @layer shared-game-data @kind logic */
import { FLIPPED, MIRRORED } from './room-lights.constants';
import type { RoomLight, RoomLightDrawing, RoomLightRow } from './room-lights.type';
import { wallOfLight } from './wall-of-light';

const readRoomLight = (drawings: readonly RoomLightDrawing[], row: RoomLightRow): RoomLight[] => {
  const [index, x, y, faces, turn, isLower] = row;
  const drawing = drawings[index];
  if (!drawing) return [];
  const { kind, width, height, center: [across, down], above } = drawing;
  const isMirrored = (turn & MIRRORED) > 0, isFlipped = (turn & FLIPPED) > 0;
  return [{
    kind, drawing, x, y, faces, isMirrored, isFlipped, height: above,
    left: x - (isMirrored ? width - across : across),
    top: y - (isFlipped ? height - down : down),
    wall: wallOfLight(drawing, faces, isMirrored),
    floor: isLower ? 'lower' : 'upper',
  }];
};

export { readRoomLight };
