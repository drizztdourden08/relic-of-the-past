/* @layer bridge-wasm @kind logic */
import type { FlightLand, WorldPoint } from './flight.type';
import { touches } from './touches';

const withoutCovered = (land: FlightLand, camera: WorldPoint): FlightLand => ({ ...land, spots: land.spots.filter((spot) => !touches(spot, camera, land)) });

export { withoutCovered };
