/* @layer bridge-wasm @kind types */
interface SmallFlame {
  x: number;
  y: number;
  size: number;
}

interface CoalsNow {
  glow: number;
  spark: { age: number; seed: number } | null;
  flame: SmallFlame | null;
  lift: number;
}

interface CoalBeat {
  every: number;
  share: number;
  wait: number;
  lasts: number;
}

interface Happening {
  age: number;
  seed: number;
}

export type { CoalBeat, CoalsNow, Happening, SmallFlame };
