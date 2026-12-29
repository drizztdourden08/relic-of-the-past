/* @layer bridge-wasm @kind logic */
import { clampToEdge } from './clamp-to-edge';

const hiddenTexture = (gl: WebGL2RenderingContext): WebGLTexture => {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  clampToEdge(gl);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  return texture;
};

export { hiddenTexture };
