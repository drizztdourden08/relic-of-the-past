/* @layer bridge-wasm @kind types */
interface StandingCast {
  number: number;
  figure: string;
  x: number;
  foot: number;
  ground: number;
  halfWidth: number;
  girth: number;
  lowest: number;
  height: number;
  top: number;
  upright: number;
  neverOn: number;
  base: number;
  lift: number;
  isRound: boolean;
  isHidden: boolean;
}

interface LampSpot {
  x: number;
  y: number;
  isCovered: boolean;
  body: StandingCast | undefined;
}

export type { LampSpot, StandingCast };
