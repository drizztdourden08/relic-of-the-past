/* @layer bridge-wasm @kind types */
import type { CoverKind } from '../snow-land';

interface SnowState {
  time: number;
  cover: CoverKind;
  amount: number;
  fall: number;
}

interface SnowNow {
  tell: (state: SnowState) => void;
  at: (time: number) => SnowState | null;
}

export type { SnowNow, SnowState };
