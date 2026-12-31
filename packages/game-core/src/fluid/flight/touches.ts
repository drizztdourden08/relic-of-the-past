/* @layer bridge-wasm @kind logic */
import { allowedScale } from './allowed-scale';
import type { FlightLand, Spot, WorldPoint } from './flight.type';

const touches = (spot: Spot, camera: WorldPoint, land: FlightLand): boolean => allowedScale({ ...land, spots: [spot] }, camera) < 1;

export { touches };
