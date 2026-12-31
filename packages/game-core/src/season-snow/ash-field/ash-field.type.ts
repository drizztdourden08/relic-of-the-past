/* @layer bridge-wasm @kind types */
import type { FieldState } from '../snow-field';
import type { createAsh } from './create-ash';

interface Speck {
  x: number;
  y: number;
  z: number;
  across: number;
  down: number;
  up: number;
  mass: number;
  radius: number;
  age: number;
  turn: number;
  isHot: boolean;
  asideX: number;
  asideY: number;
  hops: number;
}

interface AshState extends FieldState {
  specks: Speck[];
  carried: Map<string, number>;
  seconds: number;
}

interface Patch {
  x: number;
  y: number;
  halfWidth: number;
  halfDepth: number;
  share: number;
}

interface Puff {
  x: number;
  y: number;
  mass: number;
  many: number;
  across?: number;
  down?: number;
  up: number;
  spread?: number;
  wide: number;
  ring?: number;
}

interface Push {
  x: number;
  y: number;
  across: number;
  down: number;
  reach: number;
}

type AshField = ReturnType<typeof createAsh>;

export type { AshField, AshState, Patch, Puff, Push, Speck };
