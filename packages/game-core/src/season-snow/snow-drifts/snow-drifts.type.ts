/* @layer bridge-wasm @kind types */
import type { FieldState } from '../snow-field';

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

export type { Dent, DriftState, Plough, Powder, Tread };
