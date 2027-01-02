/* @layer bridge-wasm @kind types */
import type { CoreCast } from '../../shadow-casting/core-frame';
import type { Body } from '../snow-field';

interface CapStep {
  bodies: readonly Body[];
  fall: number;
  ticks: number;
}

interface SnowCap {
  step: (step: CapStep) => Body | null;
  depth: () => number;
}

type Topping = readonly [depth: number, lastRow: number];

interface ToppedCasts {
  casts: readonly CoreCast[];
  cap: number;
  amount: number;
}

export type { CapStep, SnowCap, ToppedCasts, Topping };
