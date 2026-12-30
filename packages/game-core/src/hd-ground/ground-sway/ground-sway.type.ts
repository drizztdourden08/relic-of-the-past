/* @layer bridge-wasm @kind types */
import type { Mover } from '../ground-movers';

interface PressStep {
  left: number;
  top: number;
  time: number;
  movers: readonly Mover[];
}

interface Press {
  step: (now: PressStep) => WebGLTexture;
  dispose: () => void;
}

export type { Press };
