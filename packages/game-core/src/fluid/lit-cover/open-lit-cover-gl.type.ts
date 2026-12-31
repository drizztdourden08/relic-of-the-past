/* @layer bridge-wasm @kind types */
import type { GlPass } from '../../shadow-casting/gl-passes';

interface LitCoverGl {
  gl: WebGL2RenderingContext;
  quad: WebGLBuffer;
  pass: GlPass;
  textures: Readonly<Record<'lit' | 'plain' | 'shares', WebGLTexture>>;
}

export type { LitCoverGl };
