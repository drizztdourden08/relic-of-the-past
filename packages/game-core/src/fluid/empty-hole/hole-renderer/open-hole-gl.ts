/* @layer bridge-wasm @kind logic */
import { screenQuad } from '../../../hd-water/water-renderer/screen-quad';
import { createPass } from '../../../shadow-casting/gl-passes';
import { createTexture } from '../../../webgl/gl-helpers';
import { holeFrag } from '../hole-shaders';
import type { HoleGl } from './hole-renderer.type';

const openHoleGl = (canvas: HTMLCanvasElement): HoleGl | null => {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: false });
  if (!gl) return null;
  const quad = screenQuad(gl), pass = createPass(gl, quad, holeFrag);
  if (!pass) return null;
  const plain = (): WebGLTexture => createTexture(gl, gl.NEAREST);
  return { gl, quad, pass, textures: { picture: plain(), mask: plain(), far: plain(), wall: plain(), palette: plain(), below: plain() } };
};

export { openHoleGl };
