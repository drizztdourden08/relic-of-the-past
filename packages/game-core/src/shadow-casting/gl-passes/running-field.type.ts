/* @layer bridge-wasm @kind types */
import type { GlPass, Layer, PassRun } from './gl-pass.type';

interface FieldSize {
  cols: number;
  rows: number;
  cellPx: number;
  margin: number;
}

interface FieldStep {
  at: number;
  steps: number;
  passed: number;
  from: WebGLTexture;
  window: readonly number[];
  before: readonly number[];
}

interface FieldMoment {
  left: number;
  top: number;
  time: number;
}

type FieldInputs = Omit<PassRun, 'target' | 'box'>;

interface RunningField {
  step: (moment: FieldMoment, inputsOf: (step: FieldStep) => FieldInputs) => WebGLTexture;
  dispose: () => void;
}

interface FieldParts {
  pass: GlPass;
  first: Layer;
  second: Layer;
}

export type { FieldParts, FieldSize, RunningField };
