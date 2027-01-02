/* @layer bridge-wasm @kind types */
import type { FieldState } from '../snow-field';
import type { createDrifts } from './create-drifts';

interface Powder {
  x: number;
  y: number;
  z: number;
  across: number;
  down: number;
  up: number;
  size: number;
  life: number;
  mass: number;
}

interface Tread {
  x: number;
  y: number;
  way: number;
  side: number;
}

interface DriftState extends FieldState {
  powder: Powder[];
  treads: Map<string, Tread>;
}

interface Plough {
  x: number;
  y: number;
  across: number;
  down: number;
  wide: number;
  share: number;
  throws: number;
}

interface Dent {
  x: number;
  y: number;
  halfWidth: number;
  halfDepth: number;
  share: number;
  throws: number;
}

type Drifts = ReturnType<typeof createDrifts>;

interface PloughBlade {
  plough: Plough;
  speed: number;
  aheadX: number;
  aheadY: number;
  nose: number;
  tail: number;
  each: number;
}

interface Print {
  x: number;
  y: number;
  halfWidth: number;
  halfDepth: number;
  press: number;
}

interface Burst {
  x: number;
  y: number;
  many: number;
  across?: number;
  down?: number;
  up: number;
  spread: number;
  z?: number;
}

interface SettlePlace {
  x: number;
  y: number;
  reach: number;
  flat: number;
  rounds?: number;
}

export type { Burst, Dent, DriftState, Drifts, Plough, PloughBlade, Powder, Print, SettlePlace, Tread };
