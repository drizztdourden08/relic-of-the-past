/* @layer bridge-wasm @kind logic */
import type { WorldMapPicture } from '../world-map';
import { clampToEdge } from './clamp-to-edge';

const pictureTexture = (gl: WebGL2RenderingContext, { size, colours }: WorldMapPicture): WebGLTexture => {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, size, size, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(colours.buffer));
  clampToEdge(gl);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  return texture;
};

export { pictureTexture };
