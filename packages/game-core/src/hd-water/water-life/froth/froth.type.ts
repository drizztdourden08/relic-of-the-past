/* @layer bridge-wasm @kind types */
import type { LifeFrame, Push, StampLayer } from '../water-life.type';

interface Fleck {
  x: number;
  ground: number;
  across: number;
  down: number;
  rise: number;
  age: number;
  rest: number;
  isWhite: boolean;
  isFar: boolean;
}

interface Froth {
  follow: (frame: LifeFrame, layer: StampLayer) => Push[];
}

export type { Fleck, Froth };
