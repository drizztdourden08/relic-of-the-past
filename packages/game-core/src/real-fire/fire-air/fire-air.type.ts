/* @layer bridge-wasm @kind types */
interface FireAir {
  trail: Float32Array;
  lean: number;
  tall: number;
}

interface AirStep {
  time: number;
  middle: readonly [x: number, y: number];
  mainModule: number;
}

interface PathPoint {
  time: number;
  x: number;
  y: number;
}

export type { AirStep, FireAir, PathPoint };
