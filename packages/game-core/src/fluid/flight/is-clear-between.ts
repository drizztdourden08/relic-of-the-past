/* @layer bridge-wasm @kind logic */
import type { FlightLand, WorldPoint } from './flight.type';
import { LOOK_STEP_PX } from './flight-way.constants';
import { roomAround } from './room-around';

const isClearBetween = (land: FlightLand, [from, to]: readonly [from: WorldPoint, to: WorldPoint], least: number): boolean => {
  const steps = Math.max(1, Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / LOOK_STEP_PX));
  for (let step = 0; step <= steps; step += 1) {
    const part = step / steps;
    if (roomAround(land, { x: from.x + (to.x - from.x) * part, y: from.y + (to.y - from.y) * part }) < least) return false;
  }
  return true;
};

export { isClearBetween };
