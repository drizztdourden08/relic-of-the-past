/* @layer bridge-wasm @kind types */
import type { PictureNow, TrueCore } from '../places/places.type';
import type { Spot, WorldPoint } from './flight.type';

interface FlightOptions {
  core: TrueCore;
  spots: (isDarkWorld: boolean) => readonly Spot[];
}

interface FlightAsk {
  player: WorldPoint;
  view: WorldPoint;
  target: WorldPoint;
  targetView: WorldPoint;
}

interface Flight {
  way: (ask: FlightAsk) => number;
  ahead: (picture: PictureNow) => readonly number[];
}

export type { Flight, FlightAsk, FlightOptions };
