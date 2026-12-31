/* @layer bridge-wasm @kind types */
import type { Layer } from './gl-pass.type';

interface CopyMove {
  across: number;
  down: number;
  half?: number;
}

interface LayerMove extends CopyMove {
  layer: Layer;
  sort: string;
  create: () => Layer;
}

export type { CopyMove, LayerMove };
