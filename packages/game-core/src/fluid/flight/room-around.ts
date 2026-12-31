/* @layer bridge-wasm @kind logic */
import type { FlightLand, WorldPoint } from './flight.type';
import { SPOT_MARGIN_PX } from './flight.constants';

const beyond = (at: number, from: number, length: number): number => Math.max(from - at, at - from - length);

const roomAround = ({ spots, view }: FlightLand, { x, y }: WorldPoint): number => {
  let least = Infinity;
  for (const spot of spots) least = Math.min(least, Math.max(beyond(x, spot.x, spot.width) - view.width / 2, beyond(y, spot.y, spot.height) - view.height / 2));
  return least - SPOT_MARGIN_PX;
};

export { roomAround };
