/* @layer bridge-wasm @kind types */
import type { GlPass } from './gl-pass.type';

interface Drawing {
  gl: WebGL2RenderingContext;
  quad: WebGLBuffer;
  pass: GlPass;
  textures: Readonly<Record<string, WebGLTexture>>;
}

export type { Drawing };
