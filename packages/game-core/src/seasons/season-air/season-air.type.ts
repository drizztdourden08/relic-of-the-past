/* @layer bridge-wasm @kind types */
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

interface Offset {
  across: number;
  down: number;
  square: number;
}

export type { Air, LiveBang, Offset };
