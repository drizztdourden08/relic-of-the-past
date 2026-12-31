/* @layer bridge-wasm @kind types */
import type { CoreCast } from '../../shadow-casting/core-frame';

interface Mover {
  key: string;
  x: number;
  y: number;
  height: number;
  across: number;
  down: number;
  halfWidth: number;
  weight: number;
  landed: number;
}

interface PastMover extends Mover {
  seen: number;
  highest: number;
}

interface Blade {
  x: number;
  y: number;
  reach: number;
  angle: number;
  arc: number;
}

interface Bang {
  x: number;
  y: number;
}

interface Stir {
  movers: readonly Mover[];
  blade: Blade | null;
  bangs: readonly Bang[];
}

interface BlowFacts {
  link: { x: number; y: number; facing: number; sword: number; swingFrame: number; isSpinning: boolean };
  bombs: readonly { isOff: boolean; x: number; y: number }[];
}

interface StirFrame {
  casts: readonly CoreCast[];
  left: number;
  top: number;
  ticks: number;
}

export type { Bang, Blade, BlowFacts, Mover, PastMover, Stir, StirFrame };
