/* @layer bridge-wasm @kind types */
import type { Stir } from '../season-movers';

interface Air {
  x: number;
  y: number;
  up: number;
  kick: number;
  kickX: number;
  kickY: number;
}

interface LiveBang {
  x: number;
  y: number;
  age: number;
}

interface AirPlace {
  x: number;
  y: number;
  z: number;
}

interface MovingAir {
  next: (stir: Stir) => void;
  at: (place: AirPlace, who: number, own: number) => Air;
}

interface Offset {
  across: number;
  down: number;
  square: number;
}

export type { Air, AirPlace, LiveBang, MovingAir, Offset };
