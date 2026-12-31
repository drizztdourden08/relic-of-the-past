/* @layer bridge-wasm @kind logic */
import { allowedScale } from './allowed-scale';
import type { FlightLand, Spot, WorldPoint } from './flight.type';
import { touches } from './touches';

const coveredAlong = (land: FlightLand, cameras: readonly WorldPoint[]): ReadonlySet<Spot>[] => {
  let covered = land.spots.filter((spot) => cameras[0] !== undefined && touches(spot, cameras[0], land));
  return cameras.map((camera) => {
    covered = covered.filter((spot) => touches(spot, camera, land));
    return new Set(covered);
  });
};

const openScales = (land: FlightLand, cameras: readonly WorldPoint[]): number[] => {
  const atStart = coveredAlong(land, cameras), atEnd = coveredAlong(land, [...cameras].reverse()).reverse();
  return cameras.map((camera, at) => allowedScale({ ...land, spots: land.spots.filter((spot) => !atStart[at]?.has(spot) && !atEnd[at]?.has(spot)) }, camera));
};

export { openScales };
