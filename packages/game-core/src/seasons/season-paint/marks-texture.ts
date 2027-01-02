/* @layer bridge-wasm @kind logic */
import { createTexture } from '../../webgl/gl-helpers';
import type { SeasonLand } from '../season-land';
import { ONE_PIXEL } from './season-paint.constants';
import type { SeasonGl } from './season-paint.type';

const marksTexture = ({ gl, marks }: SeasonGl, land: SeasonLand): WebGLTexture => {
  const known = marks.get(land);
  if (known) return known;
  const texture = createTexture(gl, gl.NEAREST);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  const { width, height } = land.isBare ? ONE_PIXEL : land;
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8UI, width, height, 0, gl.RGBA_INTEGER, gl.UNSIGNED_BYTE, land.marks);
  marks.set(land, texture);
  return texture;
};

export { marksTexture };
