/* @layer bridge-wasm @kind logic */
import { COST, HIGH_SCALE, LEAST_SCALE, TURN_ROOM_PX } from './flight.constants';

const cellCost = (scale: number, room: number): number => {
  if (scale < 0) return Infinity;
  if (scale < LEAST_SCALE) return COST.cloud;
  if (scale < 1) return COST.zoomed + COST.zoom * (1 / scale - 1);
  const tight = COST.tight * Math.max(0, 1 - room / TURN_ROOM_PX);
  return 1 + tight + (COST.low * (HIGH_SCALE - Math.min(scale, HIGH_SCALE))) / (HIGH_SCALE - 1);
};

export { cellCost };
