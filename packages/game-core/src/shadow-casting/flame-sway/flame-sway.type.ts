/* @layer bridge-wasm @kind types */
interface FlameWish {
  amount: number;
  isStill: boolean;
}

interface FlameNow {
  amount: number;
  time: number;
}

interface Sway {
  x: number;
  y: number;
  reach: number;
  strength: number;
}

interface SlowWave {
  seconds: number;
  share: number;
}

export type { FlameNow, FlameWish, SlowWave, Sway };
