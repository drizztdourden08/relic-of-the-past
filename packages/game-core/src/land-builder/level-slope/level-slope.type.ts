/* @layer bridge-wasm @kind types */
type LandSide = 'left' | 'right' | 'top' | 'bottom';

type SideLifts = Readonly<Record<LandSide, (number | null)[]>>;

interface LevelSlope {
  size: number;
  lifts: Float32Array;
}

export type { LandSide, LevelSlope, SideLifts };
