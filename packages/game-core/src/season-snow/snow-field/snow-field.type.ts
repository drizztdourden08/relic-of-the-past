/* @layer bridge-wasm @kind types */
import type { Bang, Blade } from '../../seasons/season-movers';
import type { SnowLand } from '../snow-land';

type Gait = 'steps' | 'hop' | 'slide' | 'fly' | 'still';

interface Body {
  key: string;
  x: number;
  y: number;
  height: number;
  across: number;
  down: number;
  halfWidth: number;
  halfDepth: number;
  weight: number;
  gait: Gait;
  landed: number;
}

interface MovedAir {
  x: number;
  y: number;
}

interface FieldStep {
  bodies: readonly Body[];
  blade: Blade | null;
  bangs: readonly Bang[];
  windAt: (x: number, y: number) => MovedAir;
  view: { left: number; top: number; width: number; height: number };
}

interface DirtyBox {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

interface CoverField {
  width: number;
  height: number;
  data: Float32Array;
  isNew: boolean;
  dirty: DirtyBox | null;
}

interface FieldState {
  land: SnowLand;
  field: CoverField;
  amount: number;
  dice: () => number;
}

interface Swing {
  angle: number;
  arc: number;
}

export type { Body, CoverField, DirtyBox, FieldState, FieldStep, Gait, MovedAir, Swing };
