/* @layer bridge-wasm @kind logic */
import { destroyFBO } from '../../webgl/gl-helpers';
import type { WaterField } from './water-field.type';

const dropField = (gl: WebGL2RenderingContext, { layer, mirror, falls, kinds, open, things }: WaterField): void => {
  for (const { framebuffer, texture } of [layer, mirror, falls]) if (framebuffer) destroyFBO(gl, { framebuffer, texture });
  for (const texture of [kinds, open, things]) gl.deleteTexture(texture);
};

export { dropField };
