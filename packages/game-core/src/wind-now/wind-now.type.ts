/* @layer bridge-wasm @kind types */
type Pair = readonly [x: number, y: number];

interface WindClock {
  hours: number;
  time: number;
  shower: number;
  middle: Pair;
  seed: number;
  isSteady: boolean;
}

interface WindAir {
  strength: number;
  angle: number;
  way: Pair;
  peak: number;
  wave: number;
}

interface WindHere {
  x: number;
  y: number;
  wave: number;
}

interface WindUniforms extends Record<string, readonly number[]> {
  u_windWay: Pair;
  u_windMiddle: Pair;
  u_windPhase: readonly [main: number, second: number, third: number];
  u_windSize: readonly [length: number, peak: number, strength: number];
}

interface Wind {
  now: () => WindAir;
  next: (clock: WindClock) => WindAir;
  at: (x: number, y: number) => WindHere;
  uniforms: () => WindUniforms;
}

interface WindStep {
  time: number;
  middle: Pair;
  mainModule: number;
}

export type { Pair, Wind, WindAir, WindClock, WindHere, WindStep, WindUniforms };
