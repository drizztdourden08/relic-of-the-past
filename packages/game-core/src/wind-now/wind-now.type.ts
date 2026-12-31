/* @layer bridge-wasm @kind types */
type Pair = readonly [x: number, y: number];

interface WindClock {
  hours: number;
  time: number;
  shower: number;
  middle: Pair;
}

interface WindState {
  strength: number;
  angle: number;
  way: Pair;
  peak: number;
  length: number;
  phases: readonly [main: number, second: number, third: number];
  middle: Pair;
  time: number;
}

interface Wind {
  next: (clock: WindClock) => WindState;
  now: () => WindState;
}

export type { Pair, Wind, WindClock, WindState };
