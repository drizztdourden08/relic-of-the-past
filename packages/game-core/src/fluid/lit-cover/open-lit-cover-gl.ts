/* @layer bridge-wasm @kind logic */
import { screenQuad } from '../../hd-water/water-renderer/screen-quad';
import { createPass } from '../../shadow-casting/gl-passes';
import { createTexture } from '../../webgl/gl-helpers';
import { litCoverFrag } from './lit-cover-frag';
import type { LitCoverGl } from './open-lit-cover-gl.type';

const openLitCoverGl = (canvas: HTMLCanvasElement): LitCoverGl | null => {
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: false });
  if (!gl) return null;
  const quad = screenQuad(gl), pass = createPass(gl, quad, litCoverFrag);
  if (!pass) return null;
  const withLevels = (): WebGLTexture => {
    const texture = createTexture(gl, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    return texture;
  };
  return { gl, quad, pass, textures: { lit: withLevels(), plain: withLevels(), shares: createTexture(gl, gl.NEAREST) } };
};

export { openLitCoverGl };
