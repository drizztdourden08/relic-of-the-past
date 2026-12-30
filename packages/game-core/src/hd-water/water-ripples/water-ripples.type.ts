/* @layer bridge-wasm @kind types */
import type { WaterField } from '../water-field';

interface RippleStep {
  left: number;
  top: number;
  time: number;
  home: readonly [x: number, y: number];
  field: WaterField;
  pushes: Float32Array;
  wakes: Float32Array;
  ways: Float32Array;
  rain: number;
}

interface Ripples {
  step: (now: RippleStep) => WebGLTexture;
  dispose: () => void;
}

export type { Ripples };
