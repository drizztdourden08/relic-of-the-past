/* @layer bridge-wasm @kind types */
import type { GroundCell } from '@rotp/game-data';

interface RimCell {
  level: GroundCell;
  picture: number;
  area: number;
}

interface GrowingCell {
  cell: number;
  level: number;
  steps: number;
}

export type { GrowingCell, RimCell };
