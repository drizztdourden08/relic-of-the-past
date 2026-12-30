/* @layer bridge-wasm @kind logic */
import { QUAD_STRIP } from './gl-passes.constants';

const openCanvas = (canvas: HTMLCanvasElement): { gl: WebGL2RenderingContext; quad: WebGLBuffer } | null => {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true, preserveDrawingBuffer: false });
  if (!gl) return null;
  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(QUAD_STRIP), gl.STATIC_DRAW);
  return { gl, quad };
};

export { openCanvas };
