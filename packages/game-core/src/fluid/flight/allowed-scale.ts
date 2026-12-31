/* @layer bridge-wasm @kind logic */
import { SPOT_MARGIN_PX } from './flight.constants';
import type { FlightLand, Spot, WorldPoint } from './flight.type';

const beyond = (at: number, from: number, length: number): number => Math.max(from - SPOT_MARGIN_PX - at, at - from - length - SPOT_MARGIN_PX, 0);

const reachOf = (spot: Spot, { view }: FlightLand, { x, y }: WorldPoint): number =>
  Math.max(beyond(x, spot.x, spot.width) / (view.width / 2), beyond(y, spot.y, spot.height) / (view.height / 2));

const allowedScale = (land: FlightLand, at: WorldPoint): number => {
  let least = Infinity;
  for (const spot of land.spots) least = Math.min(least, reachOf(spot, land, at));
  return least;
};

export { allowedScale };
