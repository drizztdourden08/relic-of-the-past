/* @layer bridge-wasm @kind types */
interface TrailPoint {
  x: number;
  y: number;
  left: number;
}

type Trail = readonly TrailPoint[];

interface Foot {
  number: number;
  row: number;
}

export type { Foot, Trail, TrailPoint };
