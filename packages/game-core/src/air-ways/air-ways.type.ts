/* @layer bridge-wasm @kind types */
type Way = readonly [x: number, y: number];

interface AirNow {
  crown: Way;
  sky: Way;
  more: number;
}

interface AirWays {
  at: (time: number) => AirNow;
}

export type { AirNow, AirWays, Way };
