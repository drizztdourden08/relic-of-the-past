/* @layer bridge-wasm @kind logic */
import { flightFrames } from './flight-frames';
import { flightTree } from './flight-tree';
import { flightWay } from './flight-way';
import type { FlightEnd, FlightFrame, FlightLand } from './flight.type';
import { scaleField } from './scale-field';

const planFlight = (land: FlightLand, ends: { start: FlightEnd; target: FlightEnd }): FlightFrame[] =>
  flightFrames(land, flightWay(flightTree(scaleField(land), ends.target), ends.start), ends);

export { planFlight };
