/* @layer bridge-wasm @kind logic */
import { screenQuad } from '../../hd-water/water-renderer/screen-quad';
import { createPass } from '../../shadow-casting/gl-passes';
import { createTexture } from '../../webgl/gl-helpers';
import { createLeafPass } from '../leaf-paint';
import { SEASON_FRAG } from './season-frag';
import type { SeasonGl } from './season-paint.type';

const openSeasonGl = (canvas: HTMLCanvasElement): SeasonGl | null => {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: false });
  if (!gl) return null;
  const quad = screenQuad(gl), paint = createPass(gl, quad, SEASON_FRAG), leaves = createLeafPass(gl);
  if (!paint || !leaves) return null;
  const plain = (): WebGLTexture => createTexture(gl, gl.NEAREST);
  return { gl, quad, paint, leaves, picture: plain(), mask: plain(), entries: plain(), palette: plain(), marks: new Map() };
};

export { openSeasonGl };
