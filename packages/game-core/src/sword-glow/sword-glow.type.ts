/* @layer bridge-wasm @kind types */
type Point = readonly [x: number, y: number];
type Tone = readonly [red: number, green: number, blue: number];

interface BladeLook {
  edge: Tone;
  shine: Tone;
}

interface Blade {
  pixels: readonly Point[];
  body: Point;
  hilt: Point;
  tip: Point;
  look: BladeLook;
  owner: number;
}

interface Spark {
  x: number;
  y: number;
  across: number;
  down: number;
  born: number;
  lasts: number;
  isStar: boolean;
  isPale: boolean;
}

interface BladePatch {
  data: Uint8Array;
  left: number;
  top: number;
}

interface BladeNow {
  blade: Blade | null;
  look: BladeLook;
  patch: BladePatch | null;
  power: number;
  isCalm: boolean;
  sparks: readonly Spark[];
}

interface BladeWish {
  level: number;
  isSpinning: boolean;
  isCalm: boolean;
  isRaised: boolean;
}

export type { Blade, BladeLook, BladeNow, BladePatch, BladeWish, Point, Spark, Tone };
