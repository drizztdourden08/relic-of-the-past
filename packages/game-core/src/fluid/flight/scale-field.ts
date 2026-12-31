/* @layer bridge-wasm @kind logic */
import { allowedScale } from './allowed-scale';
import { CELL_PX, CELLS } from './flight.constants';
import type { FlightLand, ScaleField } from './flight.type';
import { insideWorld } from './inside-world';
import { middleOfCell } from './middle-of-cell';
import { roomAround } from './room-around';

const scaleField = (land: FlightLand): ScaleField => {
  const scales = new Float32Array(CELLS * CELLS), rooms = new Float32Array(CELLS * CELLS);
  for (let cell = 0; cell < scales.length; cell += 1) {
    const middle = middleOfCell(cell), inside = insideWorld(middle, land.view);
    rooms[cell] = roomAround(land, inside);
    scales[cell] = Math.max(Math.abs(inside.x - middle.x), Math.abs(inside.y - middle.y)) <= CELL_PX ? allowedScale(land, inside) : -1;
  }
  return { land, scales, rooms };
};

export { scaleField };
