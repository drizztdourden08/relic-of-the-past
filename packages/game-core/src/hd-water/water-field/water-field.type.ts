/* @layer bridge-wasm @kind types */
import type { GlPass, Layer } from '../../shadow-casting/gl-passes';

interface FieldPasses {
  classes: GlPass;
  join: GlPass;
  distance: GlPass;
  spread: GlPass;
  field: GlPass;
  heights: GlPass;
  mirror: GlPass;
  fade: GlPass;
  falls: GlPass;
  pools: GlPass;
}

interface WaterField {
  layer: Layer;
  kinds: WebGLTexture;
  mirror: Layer;
  open: WebGLTexture;
  things: WebGLTexture;
  falls: Layer;
  width: number;
  height: number;
}

interface FieldSteps {
  field: WaterField;
  steps: readonly (() => void)[];
}

interface ByteTexture {
  data: Uint8Array | Uint16Array;
  width: number;
  height: number;
}

export type { ByteTexture, FieldPasses, FieldSteps, WaterField };
