/* @layer bridge-wasm @kind types */
import type { AtlasPlace } from './atlas-graph.type';

interface PlaceNodes {
  places: AtlasPlace[];
  place: number[];
  cell: number[];
  swims: number[];
}

export type { PlaceNodes };
