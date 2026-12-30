/* @layer bridge-wasm @kind logic */
import { destroyFBO } from '../../webgl/gl-helpers';
import type { WaterField } from './water-field.type';

const dropField = (gl: WebGL2RenderingContext, { layer, mirror, kinds, open }: WaterField): void => {
  if (layer.framebuffer) destroyFBO(gl, { framebuffer: layer.framebuffer, texture: layer.texture });
  if (mirror.framebuffer) destroyFBO(gl, { framebuffer: mirror.framebuffer, texture: mirror.texture });
  gl.deleteTexture(kinds);
  gl.deleteTexture(open);
};

export { dropField };
