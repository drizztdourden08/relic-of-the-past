/* @layer bridge-wasm @kind types */
import type { GroundCell } from '@rotp/game-data';

type LandSide = 'left' | 'right' | 'top' | 'bottom';

type SideLifts = Readonly<Record<LandSide, Float32Array>>;

interface KnownLift {
  at: number;
  lift: number;
}

interface LevelSlope {
  size: number;
  sides: SideLifts;
  lifts: Float32Array;
}

interface WideLevels {
  size: number;
  cells: readonly GroundCell[];
  lifts: Float32Array;
  isSolved: Uint8Array;
}

interface WorldLevels {
  levels: Float32Array;
  toRight: Float32Array;
  toBelow: Float32Array;
}

export type { KnownLift, LandSide, LevelSlope, SideLifts, WideLevels, WorldLevels };
