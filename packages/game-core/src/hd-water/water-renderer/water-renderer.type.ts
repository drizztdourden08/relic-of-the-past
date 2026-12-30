/* @layer bridge-wasm @kind types */
import type { GlPass } from '../../shadow-casting/gl-passes';
import type { FrameMask } from '../../shadow-casting/renderer';
import type { FieldPasses, WaterField } from '../water-field';
import type { WaterGround } from '../water-ground';

interface WaterPlace {
  field: WaterField;
  home: readonly [x: number, y: number];
}

interface WaterFrame {
  picture: TexImageSource;
  mask: FrameMask;
  entries: Uint8Array;
  tones: Float32Array;
  place: WaterPlace;
  left: number;
  top: number;
  time: number;
  brightness: number;
  strength: number;
}

interface WaterRenderer {
  bake: (ground: WaterGround) => WaterField;
  drop: (field: WaterField) => void;
  resize: (width: number, height: number) => void;
  render: (frame: WaterFrame) => void;
  dispose: () => void;
}

interface WaterGl {
  gl: WebGL2RenderingContext;
  quad: WebGLBuffer;
  bakes: FieldPasses;
  surface: GlPass;
  picture: WebGLTexture;
  mask: WebGLTexture;
  entries: WebGLTexture;
}

export type { WaterFrame, WaterGl, WaterPlace, WaterRenderer };
