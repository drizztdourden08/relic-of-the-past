/* @layer bridge-wasm @kind logic */
import { flightFrames } from './flight-frames';
import { flightTree } from './flight-tree';
import { flightWay } from './flight-way';
import type { FlightEnd, FlightFrame, FlightLand } from './flight.type';
import { openWay } from './open-way';
import { scaleField } from './scale-field';

const planFlight = (land: FlightLand, ends: { start: FlightEnd; target: FlightEnd }): FlightFrame[] => {
  const way = land.spots.length === 0 ? openWay(land, ends) : flightWay(flightTree(scaleField(land), ends.target), ends.start);
  return flightFrames(land, way, ends);
};

export { planFlight };
