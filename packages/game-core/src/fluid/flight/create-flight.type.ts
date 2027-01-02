/* @layer bridge-wasm @kind types */
import type { PictureNow, TrueCore } from '../places/places.type';
import type { Spot } from './flight.type';

interface FlightOptions {
  core: TrueCore;
  spots: (isDarkWorld: boolean) => readonly Spot[];
}

interface Flight {
  way: (...ask: number[]) => number;
  ahead: (picture: PictureNow) => readonly number[];
  lands: () => readonly number[];
  choice: (...ask: number[]) => void;
  soon: () => readonly number[];
  end: () => void;
}

export type { Flight, FlightOptions };
