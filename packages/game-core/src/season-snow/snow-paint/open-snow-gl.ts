/* @layer bridge-wasm @kind logic */
import { screenQuad } from '../../hd-water/water-renderer/screen-quad';
import { createPass } from '../../shadow-casting/gl-passes';
import { createTexture } from '../../webgl/gl-helpers';
import { DEPTH_FRAG } from './depth-frag';
import { SHOW_FRAG } from './show-frag';
import type { SnowGl } from './snow-paint.type';

const openSnowGl = (canvas: HTMLCanvasElement): SnowGl | null => {
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: false, antialias: false, preserveDrawingBuffer: false });
  if (!gl?.getExtension('EXT_color_buffer_float')) return null;
  const quad = screenQuad(gl), measure = createPass(gl, quad, DEPTH_FRAG), show = createPass(gl, quad, SHOW_FRAG);
  if (!measure || !show) return null;
  const plain = (): WebGLTexture => createTexture(gl, gl.NEAREST), untouched = plain();
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG32F, 1, 1, 0, gl.RG, gl.FLOAT, new Float32Array(2));
  return { gl, quad, measure, show, picture: plain(), mask: plain(), entries: plain(), palette: plain(), untouched, lands: new Map(), fields: new Map(), depth: null };
};

export { openSnowGl };
