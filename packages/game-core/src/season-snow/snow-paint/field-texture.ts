/* @layer bridge-wasm @kind logic */
import { createTexture } from '../../webgl/gl-helpers';
import type { CoverField } from '../snow-field';
import type { SnowGl } from './snow-paint.type';

const uploadChanged = (gl: WebGL2RenderingContext, { width, data, dirty }: CoverField): void => {
  if (!dirty) return;
  const { left, top, right, bottom } = dirty;
  gl.pixelStorei(gl.UNPACK_ROW_LENGTH, width);
  gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, left);
  gl.pixelStorei(gl.UNPACK_SKIP_ROWS, top);
  gl.texSubImage2D(gl.TEXTURE_2D, 0, left, top, right - left, bottom - top, gl.RG, gl.FLOAT, data);
  for (const setting of [gl.UNPACK_ROW_LENGTH, gl.UNPACK_SKIP_PIXELS, gl.UNPACK_SKIP_ROWS]) gl.pixelStorei(setting, 0);
};

const fieldTexture = ({ gl, fields, untouched }: SnowGl, field: CoverField | null): WebGLTexture => {
  if (!field) return untouched;
  const known = fields.get(field), texture = known ?? createTexture(gl, gl.NEAREST);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  if (known) uploadChanged(gl, field);
  else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG32F, field.width, field.height, 0, gl.RG, gl.FLOAT, field.data);
  field.dirty = null;
  fields.set(field, texture);
  return texture;
};

export { fieldTexture };
