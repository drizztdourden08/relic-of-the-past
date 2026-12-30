/* @layer bridge-wasm @kind types */
import type { GlPass, Layer } from '../../shadow-casting/gl-passes';

interface FieldPasses {
  classes: GlPass;
  join: GlPass;
  distance: GlPass;
  spread: GlPass;
  field: GlPass;
}

interface WaterField {
  layer: Layer;
  kinds: WebGLTexture;
  open: WebGLTexture;
  width: number;
  height: number;
}

interface ByteTexture {
  data: Uint8Array | Uint16Array;
  width: number;
  height: number;
}

export type { ByteTexture, FieldPasses, WaterField };
