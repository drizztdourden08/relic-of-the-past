/* @layer bridge-wasm @kind types */
import type { GlPass, PassTarget } from '../../shadow-casting/gl-passes';
import type { WaterScene } from '../live-water';
import type { FieldPasses, WaterField } from '../water-field';
import type { WaterGround } from '../water-ground';

interface WaterGl {
  gl: WebGL2RenderingContext;
  bakes: FieldPasses;
  surface: GlPass;
  relief: GlPass;
  entries: WebGLTexture;
  palette: WebGLTexture;
  fields: Map<WaterGround, WaterField>;
}

interface SurfaceDraw {
  scene: WaterScene;
  pass: GlPass;
  target: PassTarget;
  picture: WebGLTexture;
  mask: WebGLTexture;
  isScreen: boolean;
  strength: number;
}

interface WaterRenderer {
  resize: (width: number, height: number) => void;
  render: (picture: TexImageSource, scene: WaterScene) => void;
  dispose: () => void;
}

export type { SurfaceDraw, WaterGl, WaterRenderer };
